import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE, SKILLS_ARSENAL, VIDEO_PROJECTS } from '../data/portfolioData';
import {
  buildWhatsAppInquiryUrl,
  filterProjects,
  getAdjacentProjectId,
  loadSavedInquiries,
  saveInquiryToStorage,
  validateInquiry,
} from './portfolioLogic';

test('filterProjects returns all 15 unique projects (7 YouTube + 8 Reels) and narrows by category', () => {
  const all = filterProjects(VIDEO_PROJECTS, 'all');
  assert.equal(all.length, 15);

  const aiFilms = filterProjects(VIDEO_PROJECTS, 'ai-film');
  assert.equal(aiFilms.length, 5);
  assert.equal(aiFilms[0].youtubeId, 'LyfPS6miOvk');

  const docs = filterProjects(VIDEO_PROJECTS, 'documentary');
  assert.equal(docs.length, 2);

  const reels = filterProjects(VIDEO_PROJECTS, 'reels');
  assert.equal(reels.length, 8);
});

test('zero duplicate YouTube IDs, zero duplicate Instagram Reel IDs, and unique thumbnails', () => {
  const ytIds = VIDEO_PROJECTS.filter((p) => p.youtubeId).map((p) => p.youtubeId);
  const igIds = VIDEO_PROJECTS.filter((p) => p.instagramId).map((p) => p.instagramId);
  const thumbs = VIDEO_PROJECTS.map((p) => p.thumbnail);

  assert.equal(new Set(ytIds).size, ytIds.length, 'Duplicate YouTube ID found');
  assert.equal(new Set(igIds).size, igIds.length, 'Duplicate Instagram Reel ID found');
  assert.equal(new Set(thumbs).size, thumbs.length, 'Duplicate thumbnail found');
});

test('honest toolkit: zero mentions of DaVinci Resolve or After Effects anywhere in projects or skills', () => {
  const serialized = JSON.stringify({ VIDEO_PROJECTS, SKILLS_ARSENAL, PROFILE }).toLowerCase();
  assert.equal(serialized.includes('davinci'), false, 'DaVinci Resolve should not appear');
  assert.equal(serialized.includes('after effects'), false, 'After Effects should not appear');

  const claudeReels = filterProjects(VIDEO_PROJECTS, 'reels', 'Claude AI');
  assert.equal(claudeReels.length, 3);

  for (const skill of SKILLS_ARSENAL) {
    const matched = filterProjects(VIDEO_PROJECTS, 'all', skill.toolKey);
    assert.ok(matched.length >= 1, `Expected at least 1 project for tool ${skill.toolKey}`);
  }
});

test('getAdjacentProjectId wraps cleanly in both directions', () => {
  const first = VIDEO_PROJECTS[0].id;
  const last = VIDEO_PROJECTS[VIDEO_PROJECTS.length - 1].id;

  assert.equal(getAdjacentProjectId(VIDEO_PROJECTS, first, 'prev'), last);
  assert.equal(getAdjacentProjectId(VIDEO_PROJECTS, last, 'next'), first);
  assert.equal(getAdjacentProjectId([], first, 'next'), null);
});

test('validateInquiry and buildWhatsAppInquiryUrl work cleanly', () => {
  const emptyRes = validateInquiry({
    name: '',
    projectType: 'Reel',
    details: '',
  });
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.errors.name);
  assert.ok(emptyRes.errors.details);

  const validInput = {
    name: 'Aman Verma',
    projectType: 'Reel',
    details: 'Need 5 vertical reels with Hindi captions and sound effects.',
  };
  const validRes = validateInquiry(validInput);
  assert.equal(validRes.valid, true);

  const waUrl = buildWhatsAppInquiryUrl(PROFILE.phoneDigits, validInput);
  assert.ok(waUrl.startsWith('https://wa.me/916393121488?text='));
  assert.ok(decodeURIComponent(waUrl).includes('Aman Verma'));
  assert.ok(decodeURIComponent(waUrl).includes('Reel'));
});

test('saveInquiryToStorage and loadSavedInquiries persist cleanly', () => {
  const map = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };

  const saved = saveInquiryToStorage(mockStorage, {
    id: 'inq-1',
    name: 'Aman Verma',
    projectType: 'Promo video',
    details: 'Event announcement promo reel needed in 48 hours.',
    submittedAt: '2026-12-13T10:00:00Z',
  });
  assert.equal(saved.length, 1);

  const reloaded = loadSavedInquiries(mockStorage);
  assert.equal(reloaded.length, 1);
  assert.equal(reloaded[0].name, 'Aman Verma');
});
