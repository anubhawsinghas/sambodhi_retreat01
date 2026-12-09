export function LegacyPhoneIcon() {
  return (
    <svg viewBox="0 0 17 17" fill="none" aria-hidden="true">
      <path
        d="M15.5 12.3v2.2a1.4 1.4 0 01-1.6 1.4A14 14 0 011.1 3.1 1.4 1.4 0 012.5 1.5h2.2a1.4 1.4 0 011.4 1.2c.1.7.3 1.4.5 2a1.4 1.4 0 01-.3 1.5l-.9.9a11.4 11.4 0 004.3 4.3l.9-.9a1.4 1.4 0 011.5-.3c.6.2 1.3.4 2 .5a1.4 1.4 0 011.4 1.6z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LegacyCloseIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function LegacyOverlayArrow() {
  return (
    <svg viewBox="0 0 28 8" fill="none" aria-hidden="true">
      <path
        d="M0 4h25M21 1l4 3-4 3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LegacyLongArrow() {
  return (
    <svg viewBox="0 0 34 11" fill="none" aria-hidden="true">
      <path d="M27 1l6 4.5L27 10M0 5.5h32" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function LegacyShortArrow() {
  return (
    <svg viewBox="0 0 26 10" fill="none" aria-hidden="true">
      <path d="M20 1l5 4L20 9M0 5h24" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function LegacyBtnArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 15 9" fill="none" aria-hidden="true">
      <path d="M10 1l4 3.5L10 8M0 4.5h14" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function LegacyFabCalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="5"
        width="18"
        height="16"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3 10h18M8 3v4M16 3v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 15.5l2.2 2.2L16 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LegacyHeroLeafOrnament() {
  return (
    <svg viewBox="0 0 40 58" fill="none" aria-hidden="true">
      <path
        d="M20 54C13 44 4 37 3.5 27 3 17 10 11 15 14c2.2 1.4 3.8 3.6 5 6 1.2-2.4 2.8-4.6 5-6 5-3 12 3 11.5 13-.5 10-9.5 17-16.5 27Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M20 4v50" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function LegacyMapPinSmall() {
  return (
    <svg viewBox="0 0 11 14" fill="none" aria-hidden="true">
      <path
        d="M5.5 13S10 8.6 10 5.2A4.5 4.5 0 1 0 1 5.2C1 8.6 5.5 13 5.5 13Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="5.5" cy="5.2" r="1.6" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function LegacyAmenityIcon({
  icon,
}: {
  icon: 'wellness' | 'accommodation' | 'nature' | 'dining' | 'events';
}) {
  switch (icon) {
    case 'wellness':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4.4c4.4 5.4 6.7 9.2 6.7 12.4a6.7 6.7 0 1 1-13.4 0c0-3.2 2.3-7 6.7-12.4Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M3 26.6c2.6 0 2.6-2.1 5.2-2.1s2.6 2.1 5.2 2.1 2.6-2.1 5.2-2.1 2.6 2.1 5.2 2.1 2.6-2.1 5.2-2.1"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'accommodation':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M4.4 26.5V11.5M27.6 26.5v-7.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M4.4 18.7h23.2v6.1H4.4Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M8.6 18.7v-2.5a1.7 1.7 0 0 1 1.7-1.7h4.4a1.7 1.7 0 0 1 1.7 1.7v2.5"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nature':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M11 27.4v-5.2M21.6 27.4v-4.2"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M11 22.2H4.6L11 11.1l6.4 11.1H11Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M21.6 23.2h-6.1l6.1-8.8 6.1 8.8h-6.1Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M2.6 28.6h26.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'dining':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M5 24.1a11 11 0 0 1 22 0Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M2.6 27h26.8M16 13.1v-2.3"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M16 10.8a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'events':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="4.2"
            y="7.4"
            width="23.6"
            height="20.2"
            rx="2.2"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M4.2 13.4h23.6M10.6 4.4v5.2M21.4 4.4v5.2"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M16 24.2c-2.5-1.9-4.3-3.1-4.3-4.9a2.1 2.1 0 0 1 3.7-1.3 2.1 2.1 0 0 1 3.7 1.3c0 1.8-1.8 3-3.1 4.9Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function LegacyRoomTabIcon({
  icon,
}: {
  icon:
    | 'green-cave'
    | 'pyramid'
    | 'igloo'
    | 'woodland'
    | 'vertex'
    | 'lotus'
    | 'buddha-facing';
}) {
  switch (icon) {
    case 'green-cave':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M4 26c0-9 5-15 12-15s12 6 12 15" stroke="currentColor" strokeWidth="1.1" />
          <path d="M4 26h24" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M9 12c0-3 1-5 2-6M16 9c0-3 0-5 0-6M23 12c0-3-1-5-2-6"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'pyramid':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4L29 26H3L16 4Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path d="M16 4v22M9.5 15h13" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'igloo':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M3 26a13 13 0 0126 0Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M12 26v-6a4 4 0 018 0v6M4.5 18h23M9 12.5h14"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'woodland':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 27v-8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M16 20c-6 0-9-4-9-9 5-1 9 2 9 9Zm0-3c6 0 9-4 9-9-5-1-9 2-9 9Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vertex':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 14L16 6l10 8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path d="M8.5 14v6h15v-6" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M10 20v7M22 20v7M16 20v7"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 25c-7 0-12-4-12-9 4-2 8 0 9 3 0-5 1-9 3-12 2 3 3 7 3 12 1-3 5-5 9-3 0 5-5 9-12 9Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'buddha-facing':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 3l7 7H9l7-7Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M11 10v16M21 10v16M6 26h20M14 26v-6a2 2 0 014 0v6"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function LegacyRouteIcon({ icon }: { icon: 'train' | 'plane' | 'pin' }) {
  switch (icon) {
    case 'train':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="20"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M6 13h20M10.5 26l2-4M21.5 26l-2-4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="11" cy="18" r="1.3" fill="currentColor" />
          <circle cx="21" cy="18" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'plane':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4c1.1 0 2 1.5 2 3.4v4.2l9 5.2v2.6l-9-2.6v5.1l3 2.3v2l-5-1.4-5 1.4v-2l3-2.3v-5.1l-9 2.6v-2.6l9-5.2V7.4C14 5.5 14.9 4 16 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'pin':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 28s9-8.2 9-14.4A9 9 0 1 0 7 13.6C7 19.8 16 28 16 28Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="13.4" r="3.2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function LegacyZoomIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M15.4 15.4 21 21M10.5 7.6v5.8M7.6 10.5h5.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
