import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatTimecode,
  calculateProgress,
  clampTime,
  filterVideos,
  extractYouTubeId,
  buildYouTubeEmbedUrl,
  dedupeVideosById,
  isTrialFormat,
  getBriefDialogTitle,
  buildEmailDraft,
  buildMailtoUrl,
  validateContactForm,
  wrapCarouselIndex,
  getCircularOffset,
} from './studioLogic';
import { ALL_YOUTUBE_VIDEOS, CINEMATIC_VIDEOS, REELS_SHOWCASE_VIDEOS, REELS_VIDEOS, SELECTED_CUTS, STUDIO_EMAIL } from '../data/studioData';

test('formatTimecode renders 24fps MM:SS:FF accurately', () => {
  assert.equal(formatTimecode(0), '00:00:00');
  assert.equal(formatTimecode(16), '00:16:00');
  assert.equal(formatTimecode(1.5), '00:01:12');
  assert.equal(formatTimecode(15 + 23 / 24), '00:15:23');
  assert.equal(formatTimecode(-4), '00:00:00');
  assert.equal(formatTimecode(Number.NaN), '00:00:00');
  assert.equal(formatTimecode(65.25), '01:05:06');
});

test('calculateProgress and clampTime keep values within bounds', () => {
  assert.equal(calculateProgress(0, 16), 0);
  assert.equal(calculateProgress(8, 16), 50);
  assert.equal(calculateProgress(20, 16), 100);
  assert.equal(calculateProgress(-2, 16), 0);
  assert.equal(calculateProgress(4, 0), 0);

  assert.equal(clampTime(-1, 16), 0);
  assert.equal(clampTime(4.5, 16), 4.5);
  assert.equal(clampTime(19, 16), 16);
});

test('extractYouTubeId parses youtu.be, shorts, and watch URLs', () => {
  assert.equal(extractYouTubeId('https://youtu.be/fkCdsGQL63I?si=4T80Yh677Qk_rRxA'), 'fkCdsGQL63I');
  assert.equal(extractYouTubeId('https://youtube.com/shorts/SRT1V5ZmCmo?feature=share'), 'SRT1V5ZmCmo');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=vb3PKFU-tik'), 'vb3PKFU-tik');
  assert.equal(extractYouTubeId('https://youtube.com/shorts/fkCdsGQL63I'), 'fkCdsGQL63I');
  assert.equal(extractYouTubeId('not a url'), null);
});

test('buildYouTubeEmbedUrl uses youtube-nocookie domain and parameters', () => {
  const url = buildYouTubeEmbedUrl('fkCdsGQL63I', true);
  assert.ok(url.startsWith('https://www.youtube-nocookie.com/embed/fkCdsGQL63I?'));
  assert.ok(url.includes('autoplay=1'));
  assert.ok(url.includes('rel=0'));
});

test('video catalogs have unique YouTube IDs and filter correctly', () => {
  assert.equal(REELS_VIDEOS.length, 6);
  assert.equal(REELS_VIDEOS[0].id, 'agent-negotiation');
  assert.equal(REELS_VIDEOS[4].id, 'iffi-bts');
  assert.equal(REELS_SHOWCASE_VIDEOS.length, 11);
  assert.equal(CINEMATIC_VIDEOS.length, 9);
  assert.deepEqual(
    CINEMATIC_VIDEOS.map((v) => v.youtubeId),
    [
      'yg5-f1y_rO0',
      'uxQUZLuSvuc',
      'rWiZxTD794w',
      'sRoJzawx2tw',
      '12x0hdfihS4',
      'dV1sEV7kQdI',
      'J7IL9sVzxR4',
      'JNu_DA85SRw',
      'XMUFdUgEkLQ',
    ]
  );
  assert.equal(dedupeVideosById(ALL_YOUTUBE_VIDEOS).length, 20);
  assert.equal(filterVideos(SELECTED_CUTS, 'all').length, SELECTED_CUTS.length);
  assert.ok(filterVideos(SELECTED_CUTS, 'reels').every((v) => v.category === 'reels'));
  assert.ok(filterVideos(SELECTED_CUTS, 'cinematic').every((v) => v.category === 'cinematic'));
});

test('trial helpers distinguish trial reel from other project enquiries', () => {
  assert.equal(isTrialFormat('Trial reel · $20'), true);
  assert.equal(isTrialFormat('Project enquiry'), false);
  assert.equal(getBriefDialogTitle('Trial reel · $20'), 'Try a reel');
  assert.equal(getBriefDialogTitle('YouTube video'), 'Start a project');
});

test('buildEmailDraft includes optional sender details and omits blanks', () => {
  const trial = buildEmailDraft('Trial reel · $20', '  Link ready tomorrow  ', 'Sam', 'sam@example.com', 'https://drive.google.com/abc');
  assert.equal(trial.title, 'YAVA | Trial reel · $20');
  assert.ok(trial.body.includes('Name: Sam'));
  assert.ok(trial.body.includes('Reply-to: sam@example.com'));
  assert.ok(trial.body.includes('Footage / Reference: https://drive.google.com/abc'));
  assert.ok(trial.body.includes('Link ready tomorrow'));

  const monthly = buildEmailDraft('Monthly editing', '   ');
  assert.equal(
    monthly.body,
    'Hi YAVA,\n\nI’d like a quote for recurring monthly editing.\n\nThank you!'
  );
});

test('validateContactForm validates required name, email format, and message', () => {
  const emptyErrors = validateContactForm({ name: '', email: '', message: '' });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmail = validateContactForm({ name: 'Alex', email: 'alex-at-mail', message: 'Edit my reel' });
  assert.equal(badEmail.name, undefined);
  assert.ok(badEmail.email);
  assert.equal(badEmail.message, undefined);

  const valid = validateContactForm({ name: 'Alex', email: 'alex@example.com', message: 'Need 4 reels monthly' });
  assert.deepEqual(valid, {});
});

test('buildMailtoUrl encodes subject and body for studio email', () => {
  const draft = buildEmailDraft('Reels & Shorts', '3 reels / week');
  const url = buildMailtoUrl(STUDIO_EMAIL, draft);
  assert.ok(url.startsWith(`mailto:${STUDIO_EMAIL}?subject=`));
  assert.ok(url.includes(encodeURIComponent('YAVA | Reels & Shorts')));
  assert.ok(url.includes(encodeURIComponent('3 reels / week')));
});

test('carousel index wrap and circular offset handle continuous 3D decks', () => {
  assert.equal(wrapCarouselIndex(-1, 6), 5);
  assert.equal(wrapCarouselIndex(6, 6), 0);
  assert.equal(wrapCarouselIndex(13, 6), 1);
  assert.equal(wrapCarouselIndex(2, 0), 0);

  assert.equal(getCircularOffset(0, 0, 6), 0);
  assert.equal(getCircularOffset(1, 0, 6), 1);
  assert.equal(getCircularOffset(5, 0, 6), -1);
  assert.equal(getCircularOffset(4, 0, 6), -2);
  assert.equal(getCircularOffset(0, 4, 5), 1);
  assert.equal(getCircularOffset(4, 0, 5), -1);
});
