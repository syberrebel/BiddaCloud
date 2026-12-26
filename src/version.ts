/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import packageJson from '../package.json';

/**
 * Canonical Single Source of Truth for Application Versioning & Identity.
 * Follows Semantic Versioning (SemVer 2.0.0).
 */
export const APP_VERSION = packageJson.version; // Canonical SemVer SSoT from package.json
export const APP_CANONICAL_NAME = 'বিদ্যা ক্লাউড';
export const APP_CANONICAL_NAME_EN = 'BiddaCloud';
export const APP_TECHNICAL_NAME = 'biddalok';
export const APP_ID = 'com.softdows.biddalok';
export const APP_AUTHOR = 'S.M. ATIQUR RAHMAN';
export const APP_WEBSITE = '';
export const APP_CONTACT_PHONE = '';
export const APP_CONTACT_EMAIL = 'atiqurbd123@gmail.com';
export const APP_CONTACT_FACEBOOK = 'https://www.facebook.com/syberrebel';
export const APP_CONTACT_FACEBOOK_GROUP = 'https://www.facebook.com/share/g/19BLj7oUzc/';
export const APP_CONTACT_WHATSAPP_GROUP = 'https://chat.whatsapp.com/GI8PfjrmosGIkud6sMHXCu';
export const APP_DEVELOPER_PHOTO_URL = 'https://raw.githubusercontent.com/syberrebel/Email-Signature/main/IMG_20231223_224956.jpg';
export const APP_LOGO_URL = './biddacloud-logo.png';

/**
 * Canonical Schema Versioning for Migration & Compatibility Gates
 */
export const CURRENT_SCHEMA_VERSION = 6;
export const MIN_COMPATIBLE_SCHEMA_VERSION = 4;
export const MIN_SUPPORTED_APP_VERSION = '1.0.0';

/**
 * Migration-safe Canonical App-Owned File & Directory Paths (Windows/Electron)
 */
export const CANONICAL_APP_DATA_DIR = 'Biddalok by SoftDows';
export const CANONICAL_UNINSTALL_REG_KEY = 'Software\\Biddalok by SoftDows';
