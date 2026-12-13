// @description Sets the duration, use limit and temporary-membership flag of every invite you create (port of Equicord's InviteDefaults)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const settings = phoenix.settings.define({
  duration: {
    type: "select",
    title: "Invite duration",
    options: [
      { value: "0", label: "Forever" },
      { value: "1800", label: "30 minutes" },
      { value: "3600", label: "1 hour" },
      { value: "21600", label: "6 hours" },
      { value: "43200", label: "12 hours" },
      { value: "86400", label: "1 day" },
      { value: "604800", label: "7 days" },
    ],
  },
  uses: {
    type: "select",
    title: "Number of uses",
    options: [
      { value: "0", label: "Unlimited" },
      { value: "1", label: "1" },
      { value: "5", label: "5" },
      { value: "10", label: "10" },
      { value: "25", label: "25" },
      { value: "50", label: "50" },
      { value: "100", label: "100" },
    ],
  },
  temporary: { type: "switch", title: "Temporary membership", default: false },
});

phoenix.discord.onRequest({ method: "POST", pathPrefix: "/channels/", pathSuffix: "/invites" }, (req) => {
  const body = req.json() ?? {};
  return {
    body: {
      ...body,
      max_age: Number(settings.duration),
      max_uses: Number(settings.uses),
      temporary: settings.temporary,
    },
  };
});
