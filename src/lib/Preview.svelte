<script>

    let { commands = null, columns = 48 } = $props();

    let html = $state('');

    $effect(() => {
        if (!commands) {
            html = '';
            return;
        }

        let result = '';
        let classes = new Set();
        let size = '';
        let font = 'fonta';
        let align = 'left';
        let barcode = {};
        let qrcode = {};

        result += `<div class="receipt" style="--columns: ${columns};">`;

        for (let line of commands) {
            result += '<div class="text">';

            for (let command of line.commands) {

                if (command.type === 'text') {
                    result += command.value.split('').map(c => {
                        const escaped = c === ' ' ? '&nbsp;'
                            : c === '<' ? '&lt;'
                            : c === '>' ? '&gt;'
                            : c === '&' ? '&amp;'
                            : c === '"' ? '&quot;'
                            : c;
                        return `<span class='character ${font} ${size} ${[...classes.keys()].join(' ')}'>${escaped}</span>`;
                    }).join('');
                }

                if (command.type === 'raw' && command.payload) {
                    const text = new TextDecoder().decode(new Uint8Array(command.payload));
                    result += text.split('').map(c => {
                        const escaped = c === ' ' ? '&nbsp;'
                            : c === '<' ? '&lt;'
                            : c === '>' ? '&gt;'
                            : c === '&' ? '&amp;'
                            : c === '"' ? '&quot;'
                            : c;
                        return `<span class='character ${font} ${size} ${[...classes.keys()].join(' ')}'>${escaped}</span>`;
                    }).join('');
                }

                if (command.type === 'align') {
                    align = command.value;
                }

                if (command.type === 'font') {
                    font = `font${command.value.toLowerCase()}`;
                }

                if (command.type === 'style') {
                    if (command.property === 'size') {
                        size = command.value.width > 1 || command.value.height > 1
                            ? `scale w${command.value.width} h${command.value.height}` : '';
                    } else {
                        if (command.value) {
                            classes.add(command.property);
                        } else {
                            classes.delete(command.property);
                        }
                    }
                }

                if (command.type === 'barcode') {
                    if (command.property) {
                        barcode[command.property] = command.value;
                    } else {
                        if (command.value) {
                            for (let key in command.value) {
                                barcode[key] = command.value[key];
                            }
                        }

                        let symbologies = {
                            'upca': 'upca', 'upce': 'upce', 'ean13': 'ean13',
                            'ean8': 'ean8', 'code39': 'code39', 'code93': 'code93',
                            'code128': 'code128', 'code128-auto': 'code128',
                            'gs1-128': 'gs1-128', 'itf': 'interleaved2of5',
                            'codabar': 'rationalizedCodabar',
                        };

                        let properties = {
                            bcid: symbologies[barcode.symbology] || barcode.symbology,
                            text: barcode.data,
                            height: barcode.height && barcode.width ? (barcode.height / barcode.width) / 4 : 10,
                            scale: barcode.width || 2,
                        };

                        if (barcode.text) {
                            properties.includetext = 'true';
                            properties.textsize = 8;
                        }

                        result += `<div class='placeholder barcode ${align}'><img src='https://bwipjs-api.metafloor.com/?${Object.entries(properties).map(i => i[0]+'='+encodeURIComponent(i[1])).join('&')}' onerror="this.style.display='none'"></div>`;
                        barcode = {};
                    }
                }

                if (command.type === 'qrcode') {
                    if (command.property) {
                        qrcode[command.property] = command.value;
                    }

                    if (command.command === 'print') {
                        let properties = {
                            bcid: 'qrcode',
                            text: qrcode.data,
                            eclevel: (qrcode.errorlevel || 'M').toUpperCase(),
                            scale: qrcode.size || 4,
                        };

                        result += `<div class='placeholder qrcode ${align}'><img src='https://bwipjs-api.metafloor.com/?${Object.entries(properties).map(i => i[0]+'='+encodeURIComponent(i[1])).join('&')}' onerror="this.style.display='none'"></div>`;
                        qrcode = {};
                    }
                }

                if (command.type === 'image') {
                    let canvas = document.createElement('canvas');
                    canvas.width = command.width;
                    canvas.height = command.height;
                    let ctx = canvas.getContext('2d');
                    ctx.fillStyle = 'black';

                    /* ESC/POS column-major format: 5-byte header (ESC * mode nL nH),
                       then width columns of (height/8) bytes each, MSB = top pixel */
                    const headerSize = 5;
                    const bytesPerColumn = command.height / 8;

                    for (let x = 0; x < command.width; x++) {
                        for (let y = 0; y < command.height; y++) {
                            let byteIndex = headerSize + x * bytesPerColumn + Math.floor(y / 8);
                            let bit = (command.payload[byteIndex] >> (7 - (y % 8))) & 1;
                            if (bit) ctx.fillRect(x, y, 1, 1);
                        }
                    }

                    result += `<div class='placeholder image ${align}'><img src='${canvas.toDataURL()}'></div>`;
                }

                if (command.type === 'cut') {
                    result += `<div class='cut'></div>`;
                }
            }

            result += '</div>';
        }

        result += '</div>';
        html = result;
    });

</script>

<div class="preview-wrap">
    <pre class="preview">{@html html}</pre>
</div>

<style>

    .preview-wrap {
        display: flex;
        justify-content: center;
        flex: 1;
    }

    .preview {
        font-family: var(--font-stack-mono);
        font-size: 0.75rem;
        background: transparent;
        padding: 0;
        margin: 0;
        white-space: pre;
        overflow: hidden;
        flex: 1;
        display: flex;
        flex-direction: column;
    }


    /* Receipt container */

    :global(.receipt) {
        --size-a:   13px;
        --width-a:  8px;
        --height-a: 16px;

        --size-b:   10px;
        --width-b:  6px;
        --height-b: 16px;

        --columns:  48;

        --text:     #444;
        --paper:    #eee;

        color: var(--text);
        background: var(--paper);
        border-radius: 8px 8px 0 0;
        padding: 32px 32px 0 32px;
        margin: 0 auto;
        width: calc(var(--columns) * var(--width-a) + 64px);
        flex: 1;
        overflow: hidden;
    }


    /* Text lines */

    :global(.text) {
        --size: var(--size-a);
        --width: var(--width-a);
        --height: var(--height-a);

        display: flex;
        flex-wrap: wrap;
        font-family: var(--font-stack-mono);
        text-wrap: nowrap;
        min-height: var(--height);
        margin-bottom: calc(var(--height-a) / 4);
    }


    /* Font B */

    :global(.fontb) {
        --size: var(--size-b);
        --width: var(--width-b);
        --height: var(--height-b);
    }


    /* Characters */

    :global(.character) {
        --scale-x: 1;
        --scale-y: 1;

        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--width);
        font-size: var(--size);
        line-height: var(--height);
    }


    /* Text styles */

    :global(.bold) {
        font-weight: bold;
    }

    :global(.italic) {
        font-style: italic;
    }

    :global(.underline) {
        text-decoration: underline;
    }

    :global(.invert) {
        background: var(--text);
        color: var(--paper);
    }


    /* Size scaling */

    :global(.scale) {
        width: calc(var(--width) * var(--scale-x));
        line-height: calc(var(--height) * var(--scale-y));
        transform: scale(var(--scale-x), var(--scale-y));
    }

    :global(.w2) { --scale-x: 2; }
    :global(.h2) { --scale-y: 2; }
    :global(.w3) { --scale-x: 3; }
    :global(.h3) { --scale-y: 3; }
    :global(.w4) { --scale-x: 4; }
    :global(.h4) { --scale-y: 4; }
    :global(.w5) { --scale-x: 5; }
    :global(.h5) { --scale-y: 5; }
    :global(.w6) { --scale-x: 6; }
    :global(.h6) { --scale-y: 6; }
    :global(.w7) { --scale-x: 7; }
    :global(.h7) { --scale-y: 7; }
    :global(.w8) { --scale-x: 8; }
    :global(.h8) { --scale-y: 8; }


    /* Placeholders (barcode, qrcode, image) */

    :global(.placeholder) {
        width: 100%;
        overflow-x: hidden;
    }

    :global(.placeholder *) {
        display: block;
        max-width: 100%;
        height: auto;
    }

    :global(.placeholder.qrcode *) {
        zoom: 33%;
    }

    :global(.placeholder.center *) {
        margin: 0 auto;
    }

    :global(.placeholder.right *) {
        margin-left: auto;
    }


    /* Cut line */

    :global(.cut) {
        border-top: 2px dashed #fff;
        width: calc(100% + 64px);
        margin: 0 -32px;
    }

</style>
