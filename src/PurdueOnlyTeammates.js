/**
 * Purdue's tenant currently blocks @purdue.edu accounts from granting Microsoft Graph
 * consent (see MicrosoftGraphAuth.js), and for teammates whose Team Emails address is
 * itself @purdue.edu there's no separate personal Gmail/Outlook account to draft into
 * either -- any Gmail-teammate or Outlook auth they (or someone testing as them) happens
 * to have on file points somewhere other than the Purdue inbox they actually read.
 *
 * saveDraftForReview (DraftEmails.js) skips straight to the plain-email fallback for
 * anyone in this list, instead of trying Gmail/Outlook paths that would either fail or --
 * worse -- quietly succeed into the wrong mailbox and never reach Purdue at all.
 *
 * Override via the PURDUE_ONLY_TEAMMATES Script Property (comma-separated first names,
 * matching the Team Emails sheet / sponsor.responsible, case-insensitive).
 */
var DEFAULT_PURDUE_ONLY_TEAMMATES = ['drew'];

/** Pure: splits/trims/lowercases a comma-separated list, dropping empty entries. */
function parsePersonKeyList_(raw) {
  return String(raw || '')
    .split(',')
    .map(function (s) { return s.trim().toLowerCase(); })
    .filter(function (s) { return s; });
}

function getPurdueOnlyTeammates_() {
  var configured = SCRIPT_PROPS.getProperty('PURDUE_ONLY_TEAMMATES');
  return configured ? parsePersonKeyList_(configured) : DEFAULT_PURDUE_ONLY_TEAMMATES;
}

function isPurdueOnlyTeammate_(personKey) {
  var key = String(personKey || '').trim().toLowerCase();
  return getPurdueOnlyTeammates_().indexOf(key) !== -1;
}
