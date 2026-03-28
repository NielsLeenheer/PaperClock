import textClock, { name as textName } from './text.js';
import digitalClock, { name as digitalName } from './digital.js';
import asciiClock, { name as asciiName } from './ascii.js';
import sidewaysClock, { name as sidewaysName } from './sideways.js';
import binaryClock, { name as binaryName } from './binary.js';
import romanClock, { name as romanName } from './roman.js';
import wordsClock, { name as wordsName } from './words.js';
import blocksClock, { name as blocksName } from './blocks.js';
import barcodeClock, { name as barcodeName } from './barcode.js';
import degreesClock, { name as degreesName } from './degrees.js';
import wallClock, { name as wallName } from './wallclock.js';
import unixClock, { name as unixName } from './unix.js';
import fuzzyClock, { name as fuzzyName } from './fuzzy.js';
import progressClock, { name as progressName } from './progress.js';
import brailleClock, { name as brailleName } from './braille.js';
import rheinturmClock, { name as rheinturmName } from './rheinturm.js';
import tallyClock, { name as tallyName } from './tally.js';
import germanClock, { name as germanName } from './german.js';
import periodicClock, { name as periodicName } from './periodic.js';
import baseconvertClock, { name as baseconvertName } from './baseconvert.js';
import arcsClock, { name as arcsName } from './arcs.js';
import sayingClock, { name as sayingName } from './saying.js';
import doodleClock, { name as doodleName } from './doodle.js';

export const clockTypes = [
    { name: textName, fn: textClock },
    { name: digitalName, fn: digitalClock },
    { name: asciiName, fn: asciiClock },
    { name: sidewaysName, fn: sidewaysClock },
    { name: binaryName, fn: binaryClock },
    { name: romanName, fn: romanClock },
    { name: wordsName, fn: wordsClock },
    { name: blocksName, fn: blocksClock },
    { name: barcodeName, fn: barcodeClock },
    { name: degreesName, fn: degreesClock },
    { name: wallName, fn: wallClock },
    { name: unixName, fn: unixClock },
    { name: fuzzyName, fn: fuzzyClock },
    { name: progressName, fn: progressClock },
    { name: brailleName, fn: brailleClock },
    { name: rheinturmName, fn: rheinturmClock },
    { name: tallyName, fn: tallyClock },
    { name: germanName, fn: germanClock },
    { name: periodicName, fn: periodicClock },
    { name: baseconvertName, fn: baseconvertClock },
    { name: arcsName, fn: arcsClock },
    { name: sayingName, fn: sayingClock },
    { name: doodleName, fn: doodleClock },
];

let lastIndex = -1;

export function getRandomClock() {
    let index;
    do {
        index = Math.floor(Math.random() * clockTypes.length);
    } while (index === lastIndex && clockTypes.length > 1);
    lastIndex = index;
    return clockTypes[index];
}
