import { randomInt } from 'node:crypto';

export type Card = string;

export function drawCard(): Card
{
    const values =
    [
        '02', '03', '04', '05', '06', '07', '08', '09', '10',
        'JA', 'QU', 'KI', 'AC'
    ];
    const suits = ['H', 'D', 'C', 'S'];

    const value = values[randomInt(values.length)];
    const suit = suits[randomInt(suits.length)];

    return `${value}${suit}`;
}