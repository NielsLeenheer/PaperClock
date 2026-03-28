<script>

    import ReceiptPrinterEncoder from '@point-of-sale/receipt-printer-encoder';
    import WebUSBReceiptPrinter from '@point-of-sale/webusb-receipt-printer';
    import WebBluetoothReceiptPrinter from '@point-of-sale/webbluetooth-receipt-printer';

    import Preview from './lib/Preview.svelte';
    import { getRandomClock } from './lib/clocks/index.js';


    /* State */

    let connected = $state(false);
    let driver = $state(localStorage.getItem('paperclock-driver') || 'usb');
    let clockName = $state('');
    let previewCommands = $state(null);
    let previewColumns = $state(48);

    let receiptPrinter = null;
    let printerModel = null;
    let tickInterval = null;

    let usbSupported = $derived('usb' in navigator);
    let btSupported = $derived('bluetooth' in navigator);
    let supported = $derived(
        (driver === 'usb' && usbSupported) ||
        (driver === 'bluetooth' && btSupported)
    );


    /* Save driver preference */

    $effect(() => {
        localStorage.setItem('paperclock-driver', driver);
    });


    /* Auto-update preview every minute */

    function startTick() {
        tick();
        tickInterval = setInterval(tick, 60000);
    }

    function stopTick() {
        if (tickInterval) {
            clearInterval(tickInterval);
            tickInterval = null;
        }
    }

    startTick();


    /* Connection */

    function connect() {
        if (driver === 'usb') {
            receiptPrinter = new WebUSBReceiptPrinter();
        } else {
            receiptPrinter = new WebBluetoothReceiptPrinter();
        }

        receiptPrinter.addEventListener('connected', (device) => {
            connected = true;

            /* Try to match printer model for correct column width */
            let models = ReceiptPrinterEncoder.printerModels;
            let name = device.productName || device.name || '';

            let match = models.find(m =>
                name && m.name.toLowerCase().includes(name.toLowerCase())
            );

            if (match) {
                printerModel = match.id;
            }
        });

        receiptPrinter.connect();
    }

    function disconnect() {
        if (receiptPrinter) {
            receiptPrinter.disconnect();
        }
        connected = false;
        receiptPrinter = null;
        printerModel = null;
    }


    /* Clock generation */

    function createEncoder() {
        let options = {};
        if (printerModel) {
            options.printerModel = printerModel;
        }
        const encoder = new ReceiptPrinterEncoder(options);
        encoder.initialize().codepage('auto');
        return encoder;
    }

    function tick() {
        const now = new Date();
        const clock = getRandomClock();
        clockName = clock.name;

        /* Build clock once, use for both preview and print */
        const encoder = createEncoder();
        clock.fn(encoder, now);
        previewColumns = encoder.columns;
        previewCommands = encoder.encode('commands');

        if (connected && receiptPrinter) {
            const printEncoder = createEncoder();
            clock.fn(printEncoder, now);
            printEncoder.cut();
            receiptPrinter.print(printEncoder.encode());
        }
    }

    function onReceiptClick() {
        stopTick();
        startTick();
    }

</script>

<div class="container">
    <header>
        <select bind:value={driver} disabled={connected}>
            <option value="usb" disabled={!usbSupported}>USB</option>
            <option value="bluetooth" disabled={!btSupported}>Bluetooth</option>
        </select>

        {#if !connected}
            <button onclick={connect} disabled={!supported} class="btn-connect">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><path fill="#2196f3" d="M 17 2 A 1 1 0 0 0 16.123047 2.5214844 L 8.1738281 15.433594 L 8.1738281 15.435547 A 1 1 0 0 0 8 16 A 1 1 0 0 0 9 17 L 14.5 17 L 13.019531 26.800781 A 1 1 0 0 0 13 27 A 1 1 0 0 0 14 28 A 1 1 0 0 0 14.882812 27.466797 L 14.884766 27.466797 L 22.806641 14.589844 L 22.796875 14.572266 C 22.915239 14.407976 23 14.217804 23 14 C 23 13.448 22.552 13 22 13 L 16.5 13 L 17.955078 3.2949219 A 1 1 0 0 0 18 3 A 1 1 0 0 0 17 2 z"></path></svg>
                Connect
            </button>
        {:else}
            <button onclick={disconnect} class="btn-disconnect">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#9C27B0" d="M21 4H26.001V43H21z" transform="rotate(45.001 23.5 23.5)"></path><path fill="#9C27B0" d="M21 4H26.001V43H21z" transform="rotate(134.999 23.5 23.5)"></path></svg>
                Disconnect
            </button>
        {/if}

        <span class="spacer"></span>

        <button onclick={onReceiptClick} class="btn-randomize">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#666" d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
            Randomize
        </button>
    </header>

    <main>
        <Preview commands={previewCommands} columns={previewColumns} />
    </main>
</div>

<style>

    .container {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    header {
        display: flex;
        box-sizing: border-box;
        padding: 0 15px;
        background: #eee;
        border-bottom: 1px solid #ddd;
    }

    select {
        border: none;
        border-radius: 6px;
        padding: 0 28px 0 6px;
        height: 32px;
        margin: 15px 15px 15px 0;
        font-family: system-ui;
        font-weight: 600;
        font-size: 10pt;
        appearance: none;
        background: #fff;
        background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHg9IjBweCIgeT0iMHB4IiB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCI+CjxwYXRoIGZpbGw9IiMyMTk2RjMiIGQ9Ik00MyAxNy4xTDM5LjkgMTQgMjQgMjkuOSA4LjEgMTQgNSAxNy4xIDI0IDM2eiI+PC9wYXRoPgo8L3N2Zz4=);
        background-repeat: no-repeat;
        background-position: right 6px center;
        background-size: 16px;
        cursor: pointer;
        color: #333;
    }

    button {
        border: none;
        border-radius: 6px;
        background: #fff;
        color: #333;
        font-family: system-ui;
        font-weight: 600;
        font-size: 10pt;
        display: flex;
        place-items: center;
        height: 32px;
        margin: 15px 15px 15px 0;
        padding: 0px 8px;
        user-select: none;
        cursor: pointer;
    }

    button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    button svg {
        height: 75%;
        margin-right: 3px;
        stroke-width: 0;
    }

    button:disabled svg {
        opacity: 0.5;
    }

    .btn-connect {
        background-color: #bbdefb;
        color: #1976d2;
    }

    .btn-disconnect {
        background-color: #f3e5f5;
        color: #7b1fa2;
    }

    .spacer {
        flex: 1;
    }

    .btn-randomize {
        margin-left: auto;
    }

    main {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 100px 20px 0 20px;
    }

</style>
