import test from 'node:test';
import assert from 'node:assert/strict';
import { NAVIGATION_ITEMS, NAVIGATION_TRANSLATIONS, getNavLabel } from '../config/navigationConfig';
import {
  getActiveNavigationState,
  getDefaultExpandedMobileGroup,
  getVisibleNavigationItems,
  matchesRoutePattern,
} from './navigationUtils';

test('centralized navigation defines exactly 6 primary items with required dropdown children', () => {
  const visible = getVisibleNavigationItems(NAVIGATION_ITEMS);
  assert.equal(visible.length, 6);
  assert.deepEqual(
    visible.map((i) => i.label),
    ['Home', 'About', 'Services', 'Health Packages', 'Patient Guide', 'Contact Us']
  );

  const about = visible.find((i) => i.id === 'about');
  assert.deepEqual(
    about?.children?.map((c) => c.label),
    ['About Us', 'Leadership & Management']
  );

  const services = visible.find((i) => i.id === 'services');
  assert.deepEqual(
    services?.children?.map((c) => c.label),
    ['Our Medical Services', 'Diagnostic Centre', 'Our Facilities']
  );

  const healthPackages = visible.find((i) => i.id === 'health-packages');
  assert.equal(healthPackages?.children, undefined);
  assert.equal(healthPackages?.path, '/health-checkup-packages');

  const patientGuide = visible.find((i) => i.id === 'patient-guide');
  assert.deepEqual(
    patientGuide?.children?.map((c) => c.label),
    ['Patient Information', 'FAQs', 'Health Awareness', 'Gallery']
  );

  const contact = visible.find((i) => i.id === 'contact');
  assert.equal(contact?.children, undefined);
  assert.equal(contact?.path, '/contact-us');
});

test('matchesRoutePattern supports exact paths and nested wildcard patterns', () => {
  assert.equal(matchesRoutePattern('/our-team/vinit-malgave', ['/our-team/*']), true);
  assert.equal(matchesRoutePattern('/team/dr-vinit-malgave', ['/team/*']), true);
  assert.equal(matchesRoutePattern('/diagnostics/2d-echocardiography', ['/diagnostics/*']), true);
  assert.equal(matchesRoutePattern('/services/general-medicine', ['/services/*']), true);
  assert.equal(matchesRoutePattern('/contact-us', ['/services/*']), false);
});

test('getActiveNavigationState maps all routes and nested detail pages to correct parent and child', () => {
  assert.deepEqual(getActiveNavigationState({ pathname: '/', route: 'home' }), {
    activeParentId: 'home',
    activeChildId: null,
  });

  assert.deepEqual(getActiveNavigationState({ pathname: '/about-us', route: 'about' }), {
    activeParentId: 'about',
    activeChildId: 'about-us',
  });

  assert.deepEqual(getActiveNavigationState({ pathname: '/our-team', route: 'team' }), {
    activeParentId: 'about',
    activeChildId: 'leadership',
  });

  assert.deepEqual(
    getActiveNavigationState({ pathname: '/our-team/vinit-malgave', route: 'team-member' }),
    {
      activeParentId: 'about',
      activeChildId: 'leadership',
    }
  );

  assert.deepEqual(
    getActiveNavigationState({ pathname: '/services/general-medicine', route: 'services' }),
    {
      activeParentId: 'services',
      activeChildId: 'medical-services',
    }
  );

  assert.deepEqual(
    getActiveNavigationState({ pathname: '/diagnostics/ecg', route: 'diagnostics' }),
    {
      activeParentId: 'services',
      activeChildId: 'diagnostics',
    }
  );

  assert.deepEqual(getActiveNavigationState({ pathname: '/facilities', route: 'facilities' }), {
    activeParentId: 'services',
    activeChildId: 'facilities',
  });

  assert.deepEqual(
    getActiveNavigationState({ pathname: '/health-checkup-packages', route: 'packages' }),
    {
      activeParentId: 'health-packages',
      activeChildId: null,
    }
  );

  assert.deepEqual(
    getActiveNavigationState({ pathname: '/patient-information', route: 'patient-info' }),
    {
      activeParentId: 'patient-guide',
      activeChildId: 'patient-information',
    }
  );

  assert.deepEqual(getActiveNavigationState({ pathname: '/faqs', route: 'faqs' }), {
    activeParentId: 'patient-guide',
    activeChildId: 'faqs',
  });

  assert.deepEqual(
    getActiveNavigationState({ pathname: '/health-awareness', route: 'health-awareness' }),
    {
      activeParentId: 'patient-guide',
      activeChildId: 'health-awareness',
    }
  );

  assert.deepEqual(
    getActiveNavigationState({
      pathname: '/health-awareness/keep-your-heart-healthy',
      route: 'health-article',
    }),
    {
      activeParentId: 'patient-guide',
      activeChildId: 'health-awareness',
    }
  );

  assert.deepEqual(getActiveNavigationState({ pathname: '/contact-us', route: 'contact' }), {
    activeParentId: 'contact',
    activeChildId: null,
  });
});

test('getDefaultExpandedMobileGroup automatically expands the active parent dropdown only', () => {
  assert.equal(getDefaultExpandedMobileGroup({ pathname: '/', route: 'home' }), null);
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/our-team/vinit-malgave', route: 'team-member' }),
    'about'
  );
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/diagnostics', route: 'diagnostics' }),
    'services'
  );
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/patient-information', route: 'patient-info' }),
    'patient-guide'
  );
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/health-awareness', route: 'health-awareness' }),
    'patient-guide'
  );
  assert.equal(
    getDefaultExpandedMobileGroup({
      pathname: '/health-awareness/keep-your-heart-healthy',
      route: 'health-article',
    }),
    'patient-guide'
  );
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/faqs', route: 'faqs' }),
    'patient-guide'
  );
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/health-checkup-packages', route: 'packages' }),
    null
  );
  assert.equal(
    getDefaultExpandedMobileGroup({ pathname: '/contact-us', route: 'contact' }),
    null
  );
});

test('provides complete EN, MR, and HI translations for every navigation item', () => {
  for (const lang of ['en', 'mr', 'hi'] as const) {
    const bundle = NAVIGATION_TRANSLATIONS[lang];
    assert.ok(bundle.bookAppointment.length > 0);
    for (const item of NAVIGATION_ITEMS) {
      assert.ok(getNavLabel(item.translationKey, lang).length > 0);
      for (const child of item.children ?? []) {
        assert.ok(getNavLabel(child.translationKey, lang).length > 0);
      }
    }
  }
});

test('the 404 page highlights no navigation item and the location page highlights Contact', () => {
  assert.equal(getActiveNavigationState({ pathname: '/unknown', route: 'not-found' }).activeParentId, null);
  assert.equal(
    getActiveNavigationState({ pathname: '/locations/clinic-in-mhasrul-nashik', route: 'location' }).activeParentId,
    'contact'
  );
});
