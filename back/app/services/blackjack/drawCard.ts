import { randomInt } from 'node:crypto';

export type Card = string;

export function drawCard(): Card {
    const values = [
        '2', '3', '4', '5', '6', '7', '8', '9', '10',
        'J', 'Q', 'K', 'A'
    ];
    const suits = ['H', 'D', 'C', 'S'];

    const value = values[randomInt(values.length)];
    const suit = suits[randomInt(suits.length)];

    return `${value}${suit}`;
}