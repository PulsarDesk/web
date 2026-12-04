import en, { type MessageKey } from './messages/en';
import tr from './messages/tr';
import kk from './messages/kk';
import ru from './messages/ru';
import type { Lang } from './negotiate';

export const DICTS: Record<Lang, Partial<Record<MessageKey, string>>> = { en, tr, kk, ru };
