/**
 * MailerLite: adds someone to a group. For Reset buyers that starts the
 * group's welcome automation there. Server only.
 *
 *   MAILERLITE_API_KEY     an API token from MailerLite > Integrations > API
 *   MAILERLITE_GROUP_ID    the group to add buyers to, or
 *   MAILERLITE_GROUP_NAME  its name (defaults to "Reset 2026"); the id is
 *                          looked up when only the name is given
 *
 * Other lists (the Audit workbook, for one) pass their own group.
 */
const API = "https://connect.mailerlite.com/api";

const headers = (key: string) => ({
  Authorization: `Bearer ${key}`,
  "Content-Type": "application/json",
  Accept: "application/json",
});

export const mailerLiteConfigured = () => Boolean(process.env.MAILERLITE_API_KEY);

/** The buyers' group's display name, for messages to the team. */
export const mailerLiteGroupName = () => process.env.MAILERLITE_GROUP_NAME ?? "Reset 2026";

export interface MailerLiteGroup {
  /** The group's id, when it is known; skips the lookup by name. */
  id?: string;
  name: string;
  /** Make the group on first use if no group of that name exists. */
  createIfMissing?: boolean;
}

const findGroup = async (key: string, name: string) => {
  const response = await fetch(`${API}/groups?filter[name]=${encodeURIComponent(name)}&limit=25`, {
    headers: headers(key),
  });
  if (!response.ok) throw new Error(`MailerLite groups answered ${response.status}`);
  const body = (await response.json()) as { data?: { id: string; name: string }[] };
  return body.data?.find((group) => group.name.toLowerCase() === name.toLowerCase())?.id ?? null;
};

const createGroup = async (key: string, name: string) => {
  const response = await fetch(`${API}/groups`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error(`MailerLite could not create the group "${name}" (${response.status})`);
  const body = (await response.json()) as { data?: { id?: string } };
  if (!body.data?.id) throw new Error(`MailerLite created "${name}" but sent no id`);
  return body.data.id;
};

/** The id to add to: the given group, or the buyers' group from the env. */
const groupId = async (key: string, group?: MailerLiteGroup) => {
  if (group?.id) return group.id;
  if (!group && process.env.MAILERLITE_GROUP_ID) return process.env.MAILERLITE_GROUP_ID;
  const name = group?.name ?? mailerLiteGroupName();
  const found = await findGroup(key, name);
  if (found) return found;
  if (group?.createIfMissing) return createGroup(key, name);
  throw new Error(`MailerLite has no group named "${name}"`);
};

/**
 * Creates the subscriber (or updates them if they exist) and puts them
 * in the group. Throws with a plain reason if anything fails.
 */
export const addToMailerLite = async ({
  email,
  name,
  group,
}: {
  email: string;
  name?: string;
  /** Defaults to the Reset buyers' group. */
  group?: MailerLiteGroup;
}) => {
  const key = process.env.MAILERLITE_API_KEY;
  if (!key) throw new Error("MailerLite is not configured");
  const id = await groupId(key, group);
  const response = await fetch(`${API}/subscribers`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify({
      email,
      ...(name ? { fields: { name } } : {}),
      groups: [id],
    }),
  });
  if (!response.ok) {
    throw new Error(`MailerLite answered ${response.status}: ${(await response.text()).slice(0, 200)}`);
  }
};
