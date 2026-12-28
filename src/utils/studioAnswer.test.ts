import test from 'node:test';
import assert from 'node:assert/strict';
import { answerStudioQuestion } from './studioAnswer';
import {
  CINEMATIC_VIDEOS,
  REELS_SHOWCASE_VIDEOS,
  STUDIO_EMAIL,
  STUDIO_WHATSAPP,
} from '../data/studioData';

test('answers website name and about questions', () => {
  const nameAns = answerStudioQuestion('What is the name of the website?');
  assert.match(nameAns.text, /YAVA/i);

  const aboutAns = answerStudioQuestion('Tell me about us');
  assert.match(aboutAns.text, /Manoj Melinmani/i);
  assert.match(aboutAns.text, /YAVA/i);
});

test('answers pricing questions in English and Turkish', () => {
  const moneyAns = answerStudioQuestion('Give the money');
  assert.match(moneyAns.text, /\$20/);

  const turkishAns = answerStudioQuestion('Ne kadar?');
  assert.match(turkishAns.text, /\$20/);
});

test('answers turnaround time and editing process questions', () => {
  const timeAns = answerStudioQuestion('How much time will it take?');
  assert.match(timeAns.text, /24–72 hours/);

  const editAns = answerStudioQuestion('Edit a video.');
  assert.match(editAns.text, /Drive|Dropbox|first cut/i);
});

test('answers portfolio and contact email/WhatsApp questions with live counts', () => {
  const portfolioAns = answerStudioQuestion('Show me your reels and films');
  assert.ok(portfolioAns.text.includes(String(REELS_SHOWCASE_VIDEOS.length)));
  assert.ok(portfolioAns.text.includes(String(CINEMATIC_VIDEOS.length)));

  const emailAns = answerStudioQuestion('What is your contact email?');
  assert.ok(emailAns.text.includes(STUDIO_EMAIL));
  assert.ok(emailAns.text.includes(STUDIO_WHATSAPP));

  const waAns = answerStudioQuestion('WhatsApp number?');
  assert.ok(waAns.text.includes(STUDIO_WHATSAPP));
});

test('handles empty and unknown questions gracefully', () => {
  const emptyAns = answerStudioQuestion('   ');
  assert.ok(emptyAns.text.length > 0);

  const fallbackAns = answerStudioQuestion('what is the weather on mars');
  assert.ok(fallbackAns.text.includes(STUDIO_EMAIL));
});
