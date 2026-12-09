import { Disclosure, Stack, Text } from '@toast/view';
import FeatureLead from '@toast/views/postlab.foundation.feature_lead';
import RecordLedger from '@toast/views/postlab.foundation.record_ledger';
import Rows from '@toast/views/postlab.foundation.rows';
import beans from './photos/beans.jpg';
import groceries from './photos/groceries.jpg';
import padding from './photos/padding.jpg';

// The sample's pictures ship in this folder, so the frame needs no host for them; a URL from a host
// guide.md names passes through as it is.
const photos: Record<string, string> = { beans, groceries, padding };
const photo = (image?: string) => (image ? photos[image] ?? image : undefined);

type Purchase = { title: string; image?: string; meta?: string; value?: string };
type Data = {
  eyebrow?: string;
  title: string;
  summary?: string;
  latestTitle?: string;
  latest: Purchase[];
  moreTitle?: string;
  more?: Purchase[];
};

// The finding leads; the purchases follow with the shop's photos; the older ones fold under one word.
export default function SpendingPage({ data }: { data: Data }) {
  const more = data.more ?? [];
  return (
    <Stack gap="region">
      <FeatureLead data={{ eyebrow: data.eyebrow, title: data.title, description: data.summary }} />
      <Stack gap="group">
        <RecordLedger data={{ title: data.latestTitle, items: data.latest.map((p) => ({ ...p, image: photo(p.image) })) }} details="none" />
        {more.length > 0 && (
          <Disclosure label={<Text role="label">{data.moreTitle}</Text>} ariaLabel={data.moreTitle ?? ''}>
            <Rows data={{ rows: more.map((p) => ({ title: p.title, image: photo(p.image), meta: p.meta, trailing: p.value })) }} />
          </Disclosure>
        )}
      </Stack>
    </Stack>
  );
}
