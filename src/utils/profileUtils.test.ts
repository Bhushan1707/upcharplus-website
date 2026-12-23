import test from 'node:test';
import assert from 'node:assert/strict';
import { TEAM_MEMBERS, getTeamMemberBySlug } from '../config/teamData';
import {
  getMemberInitials,
  keepConnectors,
  resolveProfileViewModel,
  toggleExpertiseAccordion,
} from './profileUtils';

test('resolveProfileViewModel always returns publishedContent for Dr. Vinit Malgave regardless of preview flag', () => {
  const vinit = getTeamMemberBySlug('vinit-malgave');
  assert.ok(vinit);

  const publicVm = resolveProfileViewModel(vinit, { allowDraftSamplePreview: false });
  assert.equal(publicVm.isSamplePreview, false);
  assert.equal(publicVm.showPublicPendingNotice, false);
  assert.ok(publicVm.content);
  assert.equal(publicVm.content.expertiseCategories.length, 8);

  const devVm = resolveProfileViewModel(vinit, { allowDraftSamplePreview: true });
  assert.equal(devVm.isSamplePreview, false);
  assert.equal(devVm.showPublicPendingNotice, false);
  assert.ok(devVm.content);
});

test('resolveProfileViewModel only shows available sample content in dev preview', () => {
  const draftMembers = TEAM_MEMBERS.filter((m) => !m.isPublished);
  assert.equal(draftMembers.length, 10);

  for (const member of draftMembers) {
    const publicVm = resolveProfileViewModel(member, { allowDraftSamplePreview: false });
    assert.equal(publicVm.content, null, `${member.slug} must hide sample content in public mode`);
    assert.equal(publicVm.isSamplePreview, false);
    assert.equal(publicVm.showPublicPendingNotice, true);

    const devVm = resolveProfileViewModel(member, { allowDraftSamplePreview: true });
    assert.equal(devVm.content, member.sampleDraftContent, member.slug);
    assert.equal(devVm.isSamplePreview, member.sampleDraftContent !== null, member.slug);
    assert.equal(devVm.showPublicPendingNotice, member.sampleDraftContent === null, member.slug);
  }
});

test('toggleExpertiseAccordion enforces at most 2 open categories at once and toggles closed on repeat click', () => {
  let open: string[] = [];

  open = toggleExpertiseAccordion(open, 'diabetes-metabolic');
  assert.deepEqual(open, ['diabetes-metabolic']);

  open = toggleExpertiseAccordion(open, 'hypertension-cardio');
  assert.deepEqual(open, ['diabetes-metabolic', 'hypertension-cardio']);

  // Opening a 3rd evicts the oldest so max 2 stay open
  open = toggleExpertiseAccordion(open, 'thyroid-endocrine');
  assert.deepEqual(open, ['hypertension-cardio', 'thyroid-endocrine']);

  // Clicking an open item closes it
  open = toggleExpertiseAccordion(open, 'hypertension-cardio');
  assert.deepEqual(open, ['thyroid-endocrine']);

  // Closing the last open item leaves all collapsed
  open = toggleExpertiseAccordion(open, 'thyroid-endocrine');
  assert.deepEqual(open, []);
});

test('getMemberInitials skips honorifics and parenthetical maiden names cleanly', () => {
  assert.equal(getMemberInitials('Dr. Vinit Malgave'), 'VM');
  assert.equal(getMemberInitials('Dr. Sapana Malgave (Mahale)'), 'SM');
  assert.equal(getMemberInitials('Dr. Lalit Mahale'), 'LM');
  assert.equal(getMemberInitials('Dr. Gayatri'), 'GA');
  assert.equal(getMemberInitials('Mr. Jayesh'), 'JA');
  assert.equal(getMemberInitials('Mr. Machindra Bodake'), 'MB');
  assert.equal(getMemberInitials('Mrs. Pooja'), 'PO');
  assert.equal(getMemberInitials('Mr. Bhushan'), 'BH');
});

test('keepConnectors stops a wrapped line from starting with "&" or "–"', () => {
  assert.equal(keepConnectors('Founder & Medical Director'), 'Founder\u00a0& Medical Director');
  assert.equal(keepConnectors('Head – Medical Services'), 'Head\u00a0– Medical Services');
  assert.equal(keepConnectors('Associate Director'), 'Associate Director');
});
