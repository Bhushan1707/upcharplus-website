import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOMEPAGE_LEADERSHIP_COPY_BY_LANG,
  TEAM_MEMBERS,
  buildPersonJsonLd,
  getAboutLeadershipMembers,
  getHomepageLeadershipMembers,
  getLeadershipDirectoryMembers,
  getPublishedTeamMembers,
  getRelatedTeamMembers,
  getTeamMemberBySlug,
  getTeamMembersByCategory,
  type TeamMember,
} from './teamData';

test('homepage leadership section copy is complete across EN, MR, and HI', () => {
  for (const lang of ['en', 'mr', 'hi'] as const) {
    const copy = HOMEPAGE_LEADERSHIP_COPY_BY_LANG[lang];
    assert.ok(copy.eyebrow.trim().length > 0, `${lang} eyebrow missing`);
    assert.ok(copy.headingLine1.trim().length > 0, `${lang} headingLine1 missing`);
    assert.ok(copy.headingHighlight.trim().length > 0, `${lang} headingHighlight missing`);
    assert.ok(copy.subtitle.trim().length > 0, `${lang} subtitle missing`);
    assert.ok(copy.ctaLabel.trim().length > 0, `${lang} ctaLabel missing`);
    assert.ok(copy.viewProfileLabel.trim().length > 0, `${lang} viewProfileLabel missing`);
  }
  assert.equal(HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en.eyebrow, 'OUR LEADERSHIP');
  assert.equal(HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en.headingLine1, 'The People Behind');
  assert.equal(HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en.headingLine2Prefix, 'Our ');
  assert.equal(HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en.headingHighlight, 'Vision.');
  assert.equal(HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en.ctaLabel, 'Explore Our Leadership');
  assert.equal(HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en.viewProfileLabel, 'View Profile');
});

test('contains 11 official leadership members across 3 categories', () => {
  assert.equal(TEAM_MEMBERS.length, 11);

  const founders = getTeamMembersByCategory('founders-board');
  const executives = getTeamMembersByCategory('executive-administration');
  const operations = getTeamMembersByCategory('clinical-operations');

  assert.deepEqual(
    founders.map((m) => [m.displayName, m.designation, m.slug]),
    [
      ['Dr. Vinit Malgave', 'Co-Founder & Medical Director', 'vinit-malgave'],
      ['Dr. Sapana Malgave (Mahale)', 'CEO & Director', 'sapana-malgave'],
      ['Dr. Lalit Mahale', 'Associate Director', 'lalit-mahale'],
    ]
  );

  assert.deepEqual(
    executives.map((m) => [m.displayName, m.designation, m.slug]),
    [
      ['Dr. Gayatri', 'Chief Medical Officer', 'gayatri'],
      ['Mr. Jayesh', 'Chief Operating Officer', 'jayesh'],
      ['Mr. Machindra Bodake', 'Strategic Advisor (Marketing & Pharmacy)', 'machindra-bodake'],
    ]
  );

  assert.deepEqual(
    operations.map((m) => [m.displayName, m.designation, m.slug]),
    [
      ['Mr. Pramod Chaudhari', 'Head – Community Relations', 'pramod-chaudhari'],
      ['Mrs. Pooja', 'Front Office & Patient Experience Manager', 'pooja'],
      ['Mr. Rahul', 'Head Technician', 'rahul'],
      ['Mr. Bhushan', 'Head – Digital Operations', 'bhushan'],
      ['Kaveri Bodake', 'Chief Pharmacist', 'kaveri-bodake'],
    ]
  );
});

test('homepage and About Us previews display only the 3 founder/director members', () => {
  const homeMembers = getHomepageLeadershipMembers();
  const aboutMembers = getAboutLeadershipMembers();

  assert.equal(homeMembers.length, 3);
  assert.equal(aboutMembers.length, 3);
  assert.deepEqual(
    homeMembers.map((m) => m.slug),
    ['vinit-malgave', 'sapana-malgave', 'lalit-mahale']
  );
  assert.deepEqual(
    aboutMembers.map((m) => m.slug),
    ['vinit-malgave', 'sapana-malgave', 'lalit-mahale']
  );
});

test('the leadership directory displays four doctors and seven administrators in order', () => {
  assert.deepEqual(
    getLeadershipDirectoryMembers('our-doctors').map((member) => member.slug),
    ['vinit-malgave', 'sapana-malgave', 'lalit-mahale', 'gayatri']
  );
  assert.deepEqual(
    getLeadershipDirectoryMembers('executive-administration').map((member) => member.slug),
    ['jayesh', 'pooja', 'machindra-bodake', 'kaveri-bodake', 'pramod-chaudhari', 'rahul', 'bhushan']
  );
});

test('directory draft status excludes members from public queries and slug lookups', () => {
  const withDraft: TeamMember[] = TEAM_MEMBERS.map((member) =>
    member.slug === 'bhushan' ? { ...member, status: 'draft' } : member
  );

  assert.equal(getPublishedTeamMembers(withDraft).length, 10);
  assert.equal(getLeadershipDirectoryMembers('executive-administration', withDraft).length, 6);
  assert.equal(getTeamMemberBySlug('bhushan', withDraft), null);
  assert.equal(getTeamMemberBySlug('vinit-malgave', withDraft)?.displayName, 'Dr. Vinit Malgave');
});

test('supports slug aliases such as dr-vinit-malgave and mr-jayesh', () => {
  assert.equal(getTeamMemberBySlug('dr-vinit-malgave')?.slug, 'vinit-malgave');
  assert.equal(getTeamMemberBySlug('dr-sapana-malgave')?.slug, 'sapana-malgave');
  assert.equal(getTeamMemberBySlug('dr-lalit-mahale')?.slug, 'lalit-mahale');
  assert.equal(getTeamMemberBySlug('dr-gayatri')?.slug, 'gayatri');
  assert.equal(getTeamMemberBySlug('mr-jayesh')?.slug, 'jayesh');
  assert.equal(getTeamMemberBySlug('machindra-bodake')?.slug, 'machindra-bodake');
  assert.equal(getTeamMemberBySlug('pramod-chaudhari')?.slug, 'pramod-chaudhari');
  assert.equal(getTeamMemberBySlug('pooja')?.slug, 'pooja');
  assert.equal(getTeamMemberBySlug('rahul')?.slug, 'rahul');
  assert.equal(getTeamMemberBySlug('bhushan')?.slug, 'bhushan');
});

test('related team members prioritizes same-category members and fills up to 3 excluding current profile', () => {
  const relatedFounder = getRelatedTeamMembers('vinit-malgave');
  assert.deepEqual(
    relatedFounder.map((m) => m.slug),
    ['sapana-malgave', 'lalit-mahale', 'gayatri']
  );

  const relatedOps = getRelatedTeamMembers('bhushan');
  assert.deepEqual(
    relatedOps.map((m) => m.slug),
    ['pramod-chaudhari', 'pooja', 'rahul']
  );
});

test('Dr. Vinit Malgave is the only published profile with complete verified clinical data', () => {
  const vinit = getTeamMemberBySlug('vinit-malgave');
  assert.ok(vinit);
  assert.equal(vinit.fullName, 'Dr. Vinit Chandrakant Malgave');
  assert.equal(vinit.isPublished, true);
  assert.equal(vinit.profileStatus, 'published');
  assert.ok(vinit.publishedContent);

  assert.equal(vinit.publishedContent.qualifications.length, 2);
  assert.equal(vinit.publishedContent.professionalAppointments.length, 4);
  assert.equal(vinit.publishedContent.professionalExperience.length, 9);
  assert.equal(vinit.publishedContent.expertiseCategories.length, 8);
  assert.equal(vinit.publishedContent.clinicalApproach?.steps.length, 5);
  assert.equal(vinit.publishedContent.professionalPhilosophy.length, 8);
  assert.equal(vinit.publishedContent.vision?.objectives.length, 7);
});

test('featured founding leadership members expose exact qualifications, icons, photos, and order', () => {
  const founders = getHomepageLeadershipMembers();
  assert.deepEqual(
    founders.map((m) => ({
      id: m.id,
      name: m.displayName,
      qualification: m.qualification,
      qualificationSummary: m.qualificationSummary,
      designation: m.designation,
      specialtyIcon: m.specialtyIcon,
      profileImage: m.profileImage,
      isFeatured: m.isFeatured,
      displayOrder: m.displayOrder,
    })),
    [
      {
        id: 'vinit-malgave',
        name: 'Dr. Vinit Malgave',
        qualification: 'MBBS, MD (Medicine)',
        qualificationSummary: 'MBBS, MD (General Medicine)',
        designation: 'Co-Founder & Medical Director',
        specialtyIcon: 'stethoscope',
        profileImage: '/teamphotos/vinit-malgave.webp',
        isFeatured: true,
        displayOrder: 1,
      },
      {
        id: 'sapana-malgave',
        name: 'Dr. Sapana Malgave (Mahale)',
        qualification: 'MBBS, MD (Radiology)',
        qualificationSummary: 'MBBS, MD (Radiology)',
        designation: 'CEO & Director',
        specialtyIcon: 'imaging-monitor',
        profileImage: '/teamphotos/sapana-malgave.webp',
        isFeatured: true,
        displayOrder: 2,
      },
      {
        id: 'lalit-mahale',
        name: 'Dr. Lalit Mahale',
        qualification: 'BAMS',
        qualificationSummary: 'BAMS',
        designation: 'Associate Director',
        specialtyIcon: 'ayurveda-mortar',
        profileImage: '/teamphotos/lalit-mahale.webp',
        isFeatured: true,
        displayOrder: 3,
      },
    ]
  );
});

test('other team members have draft profiles without public biography content', () => {
  const others = TEAM_MEMBERS.filter((m) => m.slug !== 'vinit-malgave');
  assert.equal(others.length, 10);

  const nonFoundingDrafts = others.filter(
    (m) => m.slug !== 'sapana-malgave' && m.slug !== 'lalit-mahale'
  );
  assert.equal(nonFoundingDrafts.length, 8);

  for (const member of others) {
    assert.equal(member.isPublished, false, `${member.slug} must be unpublished`);
    assert.equal(member.profileStatus, 'draft', `${member.slug} must be draft`);
    assert.equal(member.publishedContent, null, `${member.slug} must not have publishedContent`);
    assert.equal(member.shortBio, null, `${member.slug} must not have public shortBio`);
    if (member.sampleDraftContent) {
      assert.equal(member.sampleDraftContent.qualifications.length, 0);
      assert.equal(member.sampleDraftContent.professionalAppointments.length, 0);
    }
  }

  for (const member of nonFoundingDrafts) {
    assert.equal(member.qualificationSummary, null, `${member.slug} must not invent degrees`);
  }
});

test('buildPersonJsonLd outputs Physician for Dr. Vinit and minimal Person for draft members', () => {
  const vinit = getTeamMemberBySlug('vinit-malgave');
  assert.ok(vinit);
  const vinitLd = buildPersonJsonLd(vinit, 'https://upcharplus.com');
  assert.equal(vinitLd['@type'], 'Physician');
  assert.equal(vinitLd.name, 'Dr. Vinit Chandrakant Malgave');
  assert.equal(vinitLd.jobTitle, 'Co-Founder & Medical Director');
  assert.equal(vinitLd.url, 'https://upcharplus.com/our-team/vinit-malgave');
  assert.equal(typeof vinitLd.description, 'string');
  assert.equal(vinitLd.image, 'https://upcharplus.com/teamphotos/vinit-malgave.webp');

  const sapana = getTeamMemberBySlug('sapana-malgave');
  assert.ok(sapana);
  const sapanaLd = buildPersonJsonLd(sapana, 'https://upcharplus.com');
  assert.equal(sapanaLd['@type'], 'Person');
  assert.equal(sapanaLd.jobTitle, 'CEO & Director');
  assert.equal('description' in sapanaLd, false);
  assert.equal(sapanaLd.image, 'https://upcharplus.com/teamphotos/sapana-malgave.webp');
  assert.equal('award' in sapanaLd, false);
});
