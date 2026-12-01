import mobileHomeImg from '@/shared/assets/mobile-home.jpg';
import mobileBooksImg from '@/shared/assets/mobile-books.jpg';
import mobileAnalyticsImg from '@/shared/assets/mobile-analytics.jpg';
import mobileEventsImg from '@/shared/assets/mobile-events.jpg';
import libraryFloorMapImg from '@/shared/assets/library-floor-map.png';
import heroSuiteImg from '@/shared/assets/smartlib-hero-mobile.jpg';

export interface ProblemSolutionItem {
  id: string;
  issueCode: string;
  issueTitle: string;
  issueDescription: string;
  solutionTitle: string;
  solutionDescription: string;
  impactBadge: string;
}

export interface SnapshotItem {
  id: string;
  title: string;
  category: 'mobile' | 'web';
  platformLabel: string;
  caption: string;
  image: string;
  highlights: string[];
}

export interface MobileScreenItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  image: string;
  badge: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  previewLabel: string;
  previewStatus: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  open: boolean;
}

export const studentProblemSolutions: ProblemSolutionItem[] = [
  {
    id: 's1',
    issueCode: '01',
    issueTitle: 'No free seat when you arrive',
    issueDescription:
      'You travel to the library only to find every study chair and cabin is already full.',
    solutionTitle: 'See free seats & book ahead',
    solutionDescription:
      'Check live empty seats on your phone and book your desk before leaving home.',
    impactBadge: 'Saves 25+ min daily'
  },
  {
    id: 's2',
    issueCode: '02',
    issueTitle: 'Long lines at the entry desk',
    issueDescription:
      'Waiting in line to write your name in a paper register wastes your study time.',
    solutionTitle: '3-second QR check-in at your seat',
    solutionDescription:
      'Walk straight to your booked desk and scan its QR sticker with the SmartLib app.',
    impactBadge: 'No paper, no line'
  },
  {
    id: 's3',
    issueCode: '03',
    issueTitle: 'Hard to know if a book is free',
    issueDescription:
      'You search shelf after shelf without knowing if someone else already took the book.',
    solutionTitle: 'Search & reserve books on your phone',
    solutionDescription:
      'Check how many copies are free, reserve a book in one tap, or open digital PDFs.',
    impactBadge: 'Instant book status'
  },
  {
    id: 's4',
    issueCode: '04',
    issueTitle: 'No record of your study hours',
    issueDescription:
      'You cannot see how many hours you studied this week or track your daily study goals.',
    solutionTitle: 'Automatic study timer & goal tracker',
    solutionDescription:
      'Every check-in logs your study hours, fills weekly goal rings, and earns reward points.',
    impactBadge: 'Track daily progress'
  }
];

export const librarianProblemSolutions: ProblemSolutionItem[] = [
  {
    id: 'l1',
    issueCode: '01',
    issueTitle: 'Fake bookings block empty seats',
    issueDescription:
      'Students book a seat and never show up, so empty chairs stay locked while others wait.',
    solutionTitle: 'Unchecked seats open automatically',
    solutionDescription:
      'If a student does not scan the desk QR within 15 minutes, the seat opens for the next student.',
    impactBadge: 'Zero wasted seats'
  },
  {
    id: 'l2',
    issueCode: '02',
    issueTitle: 'No live view of who is inside',
    issueDescription:
      'Staff have to walk through every floor just to count empty seats and spot crowded zones.',
    solutionTitle: 'Live floor map on one screen',
    solutionDescription:
      'See every floor, cabin, and desk live from your counter — free, booked, or occupied.',
    impactBadge: '100% live visibility'
  },
  {
    id: 'l3',
    issueCode: '03',
    issueTitle: 'Messy paper logs & slow reports',
    issueDescription:
      'Writing daily attendance by hand and making weekly reports takes hours of extra work.',
    solutionTitle: '1-click attendance & PDF/CSV reports',
    solutionDescription:
      'Every check-in saves automatically so you can export daily or weekly reports in seconds.',
    impactBadge: 'Saves hours weekly'
  },
  {
    id: 'l4',
    issueCode: '04',
    issueTitle: 'Hard to track books & events',
    issueDescription:
      'Keeping track of borrowed books, late returns, and seminar attendees in separate files causes errors.',
    solutionTitle: 'All-in-one book & event desk',
    solutionDescription:
      'Approve pickups and returns, send late alerts, and scan digital event passes in one place.',
    impactBadge: 'Everything in one place'
  }
];

export const snapshotsGallery: SnapshotItem[] = [
  {
    id: 'mobile-dashboard',
    title: 'Student Mobile Home & SmartLib AI',
    category: 'mobile',
    platformLabel: 'Mobile App • Android',
    caption:
      'Find and book seats across 15+ open libraries, chat with SmartLib AI, launch Focus Timer & Focus Shield, and track weekly study target goals.',
    image: mobileHomeImg,
    highlights: ['Find & Book a Seat', 'SmartLib AI Tutor', 'Focus Timer & Goal Rings']
  },
  {
    id: 'floor-map',
    title: '2D Library Floor Plan & Zoning Engine',
    category: 'web',
    platformLabel: 'Web & Mobile Map',
    caption:
      'Structured floor plans dividing Silent Study Hall, Collaborative Study Tables, Soundproof Private Cabins, Book Stacks, and Digital Media Lab.',
    image: libraryFloorMapImg,
    highlights: ['5 color-coded study zones', 'Cabins, pods & group tables', 'Real-time seat status sync']
  },
  {
    id: 'web-mobile-suite',
    title: 'Web Admin & Multi-Device Platform',
    category: 'web',
    platformLabel: 'Web Portal + Mobile',
    caption:
      'Synchronized librarian analytics dashboard on desktop paired with instant mobile seat reservation and arrival notifications.',
    image: heroSuiteImg,
    highlights: ['Role-based web portals', 'Live occupancy charts', 'Instant cross-device sync']
  },
  {
    id: 'mobile-books',
    title: 'Mobile Book Catalog & Recommendations',
    category: 'mobile',
    platformLabel: 'Mobile App • Catalog',
    caption:
      'Curated CA & academic textbook carousels, branch filters, copy availability indicators, favorites, and instant digital reservations.',
    image: mobileBooksImg,
    highlights: ['Branch-filtered catalog', 'Live copy count badges', 'One-tap book reservations']
  },
  {
    id: 'mobile-analytics',
    title: 'Mobile Study Analytics & Focus Insights',
    category: 'mobile',
    platformLabel: 'Mobile App • Analytics',
    caption:
      'Track weekly study hours trend, focus consistency percentage, peak productivity hours, top study spots, and session history.',
    image: mobileAnalyticsImg,
    highlights: ['Study hours trend bar chart', 'Focus consistency score', 'Peak study window tracking']
  },
  {
    id: 'mobile-events',
    title: 'Workshops, Seminars & Digital Pass',
    category: 'mobile',
    platformLabel: 'Mobile App • Events',
    caption:
      'Discover upcoming academic workshops and trainee programs, check entry pricing, register in one tap, and view your Digital Pass Ticket.',
    image: mobileEventsImg,
    highlights: ['Free & paid workshops', 'Verified registration status', 'Instant digital pass ticket']
  }
];

export const mobileAppScreens: MobileScreenItem[] = [
  {
    id: 'dashboard',
    label: 'Home & SmartLib AI',
    badge: 'Live Home',
    headline: 'Book seats, launch Focus Shield & ask SmartLib AI',
    description:
      'See open libraries nearby, book your seat in one tap, chat with SmartLib AI, start Focus Timer or Focus Shield, and track your weekly study goal ring.',
    image: mobileHomeImg
  },
  {
    id: 'books',
    label: 'Books & E-Library',
    badge: 'Smart Catalog',
    headline: 'Recommended textbooks & live copy availability',
    description:
      'Filter across all partner libraries, explore curated CA & academic recommendations, see exact remaining copies, and reserve books from your phone.',
    image: mobileBooksImg
  },
  {
    id: 'analytics',
    label: 'Study Analytics',
    badge: '94% Focus',
    headline: 'Turn every library visit into measurable progress',
    description:
      'Review weekly study hour trends, focus consistency scores, peak productivity windows, and your most visited library locations.',
    image: mobileAnalyticsImg
  },
  {
    id: 'events',
    label: 'Events & Digital Pass',
    badge: 'QR Pass',
    headline: 'Seminars, workshops & instant digital tickets',
    description:
      'Browse upcoming awareness sessions and workshops, register effortlessly, and open your verified Digital Pass Ticket at the venue door.',
    image: mobileEventsImg
  }
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Discover a Library',
    description:
      'Browse nearby partner libraries on web or mobile and compare live seat availability, zones, and opening hours.',
    previewLabel: '15 Libraries Open',
    previewStatus: '42 seats free now'
  },
  {
    step: '02',
    title: 'Pick Your Desk on Live Map',
    description:
      'Choose a silent desk, group study table, or private soundproof cabin directly from the 2D floor layout.',
    previewLabel: 'Cabin #C-1 • Zone A',
    previewStatus: 'Instant reservation'
  },
  {
    step: '03',
    title: 'Scan Desk QR to Check In',
    description:
      'Arrive at your seat and scan the desk QR code with the SmartLib app to verify your occupancy instantly.',
    previewLabel: 'Desk QR Verified',
    previewStatus: 'Session started'
  },
  {
    step: '04',
    title: 'Track Study & Earn Rewards',
    description:
      'Log focused study hours, extend sessions when needed, reserve books, and climb loyalty milestones.',
    previewLabel: '21.3 hrs Studied',
    previewStatus: '+120 pts earned'
  }
];

export const defaultFaqList: FaqItem[] = [
  {
    question: 'How does interactive seat booking prevent overcrowding?',
    answer:
      'SmartLib displays live floor plans with real-time seat states (Available, Reserved, Occupied). Once you reserve a desk, it is locked exclusively for your slot so you never commute to a full room.',
    open: true
  },
  {
    question: 'What happens if someone books a seat and does not show up?',
    answer:
      'SmartLib enforces an automatic check-in grace window. If the student does not scan the desk QR code within the configured window, the reservation auto-releases and notifies the next student in the queue.',
    open: false
  },
  {
    question: 'How do I install the SmartLib Android Mobile App (APK)?',
    answer:
      'Click the "Download Android APK" button in the Mobile App section below to download SmartLib v1.0.3 directly. Open the downloaded file on your Android 8.0+ phone, allow installation from your browser if prompted, and sign in with your existing student credentials.',
    open: false
  },
  {
    question: 'Can iPhone or desktop users access SmartLib without the APK?',
    answer:
      'Yes! The full SmartLib Web Portal works smoothly on iOS Safari, Android browsers, tablets, and desktops with the same live seat maps, QR check-in, book catalog, and analytics.',
    open: false
  },
  {
    question: 'How can libraries or institutions onboard their campus?',
    answer:
      'Use the Contact Details or Campus Inquiry form at the bottom of this page. Our team helps configure your multi-floor layouts, seat QR codes, book inventory, and librarian accounts.',
    open: false
  }
];
