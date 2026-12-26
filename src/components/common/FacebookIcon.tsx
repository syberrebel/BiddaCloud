import React, { useState } from 'react';
import { Users } from 'lucide-react';
import {
  APP_AUTHOR,
  APP_CONTACT_FACEBOOK,
  APP_CONTACT_FACEBOOK_GROUP,
  APP_CONTACT_WHATSAPP_GROUP,
  APP_DEVELOPER_PHOTO_URL,
  APP_LOGO_URL,
} from '../../version';

export const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.776-1.63 1.57v1.887h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.918 8.437-9.94Z" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.83-.2-.48-.41-.41-.55-.42-.14-.01-.31-.01-.47-.01Z" />
  </svg>
);

interface DeveloperAvatarProps {
  src?: string;
  alt?: string;
  className?: string;
  showLogoBadge?: boolean;
}

export const DeveloperAvatar: React.FC<DeveloperAvatarProps> = ({
  src = APP_DEVELOPER_PHOTO_URL,
  alt = APP_AUTHOR,
  className = 'w-14 h-14 rounded-2xl',
  showLogoBadge = true,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative shrink-0 ${className}`}>
      <img
        src={hasError ? APP_LOGO_URL : src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => {
          if (!hasError) setHasError(true);
        }}
        className={`w-full h-full rounded-[inherit] border border-sky-200 dark:border-sky-700/80 shadow-sm ${
          hasError ? 'object-contain bg-white p-1' : 'object-cover object-top bg-slate-100'
        }`}
      />
      {showLogoBadge && !hasError && (
        <img
          src={APP_LOGO_URL}
          alt="BiddaCloud"
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-md bg-white p-0.5 object-contain border border-sky-200 shadow-xs"
        />
      )}
    </div>
  );
};

interface FacebookLinkButtonProps {
  label?: string;
  compact?: boolean;
  className?: string;
  title?: string;
}

export const FacebookLinkButton: React.FC<FacebookLinkButtonProps> = ({
  label = 'Facebook',
  compact = false,
  className = '',
  title = 'Contact developer on Facebook',
}) => (
  <a
    href={APP_CONTACT_FACEBOOK}
    target="_blank"
    rel="noopener noreferrer"
    title={title}
    aria-label={title}
    className={
      className ||
      (compact
        ? 'inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg bg-[#1877F2] hover:bg-[#1465d2] text-white text-[10px] font-bold transition-colors shrink-0'
        : 'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2] hover:bg-[#1465d2] text-white text-xs font-bold shadow-xs transition-colors shrink-0')
    }
  >
    <FacebookIcon className={compact ? 'w-3 h-3 shrink-0' : 'w-3.5 h-3.5 shrink-0'} />
    {label && <span>{label}</span>}
  </a>
);

interface DeveloperSocialButtonsProps {
  isBn: boolean;
  compact?: boolean;
  className?: string;
}

export const DeveloperSocialButtons: React.FC<DeveloperSocialButtonsProps> = ({
  isBn,
  compact = false,
  className = '',
}) => {
  const baseBtn = compact
    ? 'inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors shadow-xs'
    : 'inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors shadow-xs';

  return (
    <div className={className || 'grid grid-cols-1 sm:grid-cols-3 gap-2'}>
      <a
        href={APP_CONTACT_FACEBOOK}
        target="_blank"
        rel="noopener noreferrer"
        title={isBn ? 'ডেভেলপারের ফেসবুক প্রোফাইল' : 'Developer Facebook Profile'}
        className={`${baseBtn} bg-[#1877F2] hover:bg-[#1465d2] text-white`}
      >
        <FacebookIcon className={compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
        <span className="truncate">{isBn ? 'ফেসবুক প্রোফাইল' : 'FB Profile'}</span>
      </a>

      <a
        href={APP_CONTACT_FACEBOOK_GROUP}
        target="_blank"
        rel="noopener noreferrer"
        title={isBn ? 'ফেসবুক গ্রুপে যুক্ত হোন' : 'Join Facebook Group'}
        className={`${baseBtn} bg-[#0c56c2] hover:bg-[#09439a] text-white`}
      >
        <Users className={compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
        <span className="truncate">{isBn ? 'ফেসবুক গ্রুপ' : 'FB Group'}</span>
      </a>

      <a
        href={APP_CONTACT_WHATSAPP_GROUP}
        target="_blank"
        rel="noopener noreferrer"
        title={isBn ? 'হোয়াটসঅ্যাপ গ্রুপে যুক্ত হোন' : 'Join WhatsApp Group'}
        className={`${baseBtn} bg-[#16a34a] hover:bg-[#15803d] text-white`}
      >
        <WhatsAppIcon className={compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
        <span className="truncate">{isBn ? 'হোয়াটসঅ্যাপ গ্রুপ' : 'WhatsApp Group'}</span>
      </a>
    </div>
  );
};
