# PaperClock

A receipt printer clock that prints the current time in a random format every minute. Connect a thermal receipt printer via USB or Bluetooth and let it print a never-ending stream of creative clock faces.

## Clock Types

PaperClock includes 23 different clock formats:

- **Text** — plain text time
- **Digital** — large block digit display
- **ASCII** — ASCII art clock face
- **Sideways** — rotated text
- **Binary** — binary representation
- **Roman** — Roman numerals
- **Words** — time in words ("twenty to eight")
- **Blocks** — block character display
- **Barcode** — QR code with the current time
- **Degrees** — time as degrees, radians and more
- **Wall Clock** — analog clock face
- **Unix** — seconds since epoch
- **Fuzzy** — approximate time ("almost half past nine")
- **Progress** — day progress bar with percentage
- **Braille** — braille pattern display
- **Rheinturm** — inspired by the Düsseldorf Rheinturm clock
- **Tally Marks** — hand-drawn tally marks with jitter
- **German** — time as a German number word
- **Periodic Table** — hours and minutes as chemical elements by atomic number
- **Base Converter** — time in decimal, binary, octal, hex and base36
- **Arc Clock** — concentric arcs for hours and minutes
- **Saying** — random quotes about time
- **Doodle** — random abstract line drawing

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## How It Works

Open the app in a browser, select USB or Bluetooth, and connect your receipt printer. PaperClock will automatically print a randomly chosen clock format every 60 seconds. Click the **Randomize** button to get a new clock immediately.

The web preview shows an on-screen rendering of the receipt output using the same ESC/POS command stream that gets sent to the printer.
