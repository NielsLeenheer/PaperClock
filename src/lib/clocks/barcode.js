export const name = 'Barcode Time';

export default function(encoder, date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const timeStr = `${hours}:${minutes}:${seconds}`;
    const barcodeData = `${hours}${minutes}${seconds}`;

    encoder
        .align('center')
        .newline()
        .text('The current time is')
        .newline()
        .newline()
        .qrcode(timeStr, { errorlevel: 'm', size: 6 })
        .newline();

    return encoder;
}
