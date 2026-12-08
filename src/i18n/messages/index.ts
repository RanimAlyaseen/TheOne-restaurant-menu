import type { Locale } from '../../domain/types';
import { ar } from './ar';
import { en } from './en';
import { tr, type Messages } from './tr';

export const messages: Record<Locale, Messages> = { tr, en, ar };
