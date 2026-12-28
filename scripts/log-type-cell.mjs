// Log types that are only ever built from an audit log entry, so they are
// never sent unless Quark has View Audit Log. Checked against the handlers in
// serverlog (src/handlers/client/guildAuditLogEntryCreate.ts and the events
// that call fetchAuditLogs without catching a missing permission).
//
// This is NOT the same list as AUDIT_LOG_DEPENDENT_TYPES in database-tools:
// soundboard and AutoMod rule logs (93-98) are sent from their own gateway
// events and only lose the executor, while bulk delete (3), Thread Delete (11),
// Bot Added (57), Thread Updated (87) and the four logs split out of it, Thread
// Closed, Reopened, Locked and Unlocked (109-112), do depend on the audit log.
const NEEDS_AUDIT_LOG = new Set([
  39, 40, 41, 42, 43, 31, 32, 33, 44, 45, 50, 53, 27, 28, 29, 47, 48, 49, 79,
  80, 81, 82, 83, 84, 85, 30, 52, 25, 46, 24, 36, 37, 38, 65, 66, 67, 90, 91,
  92, 14, 22, 54, 59, 60, 61, 3, 11, 57, 87, 102, 107, 109, 110, 111, 112,
]);

export const auditShield = '<Tooltip tip="Quark needs the View Audit Log permission to send this log."><img src="/images/audit-log.svg" alt="Requires View Audit Log" width="16" height="16" noZoom /></Tooltip>';

export const botIcon = '<Tooltip tip="Quark logs this even when a bot did it or it happened to a bot."><img src="/images/always-bots.svg" alt="Always logged for bots" width="16" height="16" noZoom /></Tooltip>';

export function logTypeCells({ id, name }, discordTitle, alwaysLogsBots) {
  const icon = `<img src="https://quark.bot/public/icons/logs/${id}.svg" alt="" width="24" height="24" noZoom loading="lazy" />`;
  const shield = NEEDS_AUDIT_LOG.has(id) ? `&nbsp;${auditShield}` : "";
  // Rule Action reports Quark's own work. It has no executor for bot rules.
  const bot = id !== 101 && alwaysLogsBots.has(id) ? `&nbsp;${botIcon}` : "";
  const subtitle = discordTitle && discordTitle !== name
    ? `<span className="discord-title">${discordTitle}</span>`
    : "";
  return `${icon} | **${name}**${shield}${bot}${subtitle}`;
}
