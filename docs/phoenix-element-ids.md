# Phoenix element IDs

The IDs a `.theme.css` can target in Discord Phoenix on desktop (see Sunbird's `docs/element-rules.md` for the selector
syntax). Recorded from the Linux build on 2026-12-13 while using the Friends page, DMs, a server with a member list,
search, threads and the emoji picker. Indentation is nesting; only IDs are listed, so unnamed containers are skipped.
Types and `{}`-templated IDs are left out. Not every ID shows on every screen.

Everything on the main screen is a direct child of `#app-body`: `#rail-nav` (servers), `#sidebar-nav` (channels or DMs),
`#user-panels`, `#channel-header`, `#chat-pane`, `#member-list-aside`, `#dm-profile-aside`, `#friends-main` and the
side panels. The title bar is under `#app-title`, a sibling of `#app-body`.

```
app-body
  build-expiring-dismiss
  channel-header
    channel-header-pinot-label-trigger
    channel-header-title
      channel-header-title-prefix
      dm-header-name
        dm-header-name
    channel-header-title-before
    channel-header-topic
      channel-header-topic-open
        header-topic-text
    channel-header-type
    dm-header-avatar
      mana-avatar
    header-follow
    rich-text-menu
      mana-field
        rich-text-caret
    search-clear
      search-clear-icon
    search-popout-listbox
    tb-add-gdm
    tb-bell
    tb-members
    tb-pins
    tb-threads
    tb-video-call
    tb-voice-call
  channel-sidebar-resize
  chat-pane
    chat-heading
    chat-messages-section
      chat-messages
        chat-rows
        chat-scrollbar
        no-history-welcome
      chat-placeholders
        chat-loading
    chat-pinot-member-notice
      link-target
      pinot-member-notice-dismiss
    composer-area
      composer-backing
      composer-scroller
        apps
        attach
        composer-field
        emoji-tooltip
        gif-favorited-tip
        mana-leaf
        sticker
      mana-leaf
    new-messages-bar-controls
      new-messages-bar-reveal
        new-messages-bar-frame
  dm-profile-aside
    dm-profile-heading
    profile-theme
      profile-reveal
        profile-card-reveal
  friends-main
    friends-header
      friends-header-children
      friends-new-gdm
    friends-tab-panel
      friends-list
        friends-list-rows
      friends-search-results
  member-list-aside
    member-list
      member-activity-header
        member-activity-header-toggle
        member-activity-settings
      member-activity-row
        member-activity
    member-list-heading
  rail-nav
    rail
      rail-list
        guild
        home
        udm
    rail-unread-bottom
    rail-unread-top
  root-typing-cover
    chat-typing-channel
      chat-typing-guild
        typing-row
  search-results-panel
    search-filters
    search-results
      search-results-text
        search-rows
    search-results-total
      search-header-spinner
        mana-leaf
        mana-spinner
    search-sort
  side-panel-dm-profile
  side-panel-members
  side-panel-search
  sidebar-nav
    channels
      channel-list-drop
        channel-list-box
        channel-unread-top
      dm-list-box
        dm-list
    dm-header
    guild-banner
    guild-banner-hover
    guild-header-row
      channels-heading
      guild-header
        guild-header-badge-shadow
        guild-header-badge-tip
        guild-header-chevron-shadow
        guild-header-name-shadow
      guild-header-invite
        guild-header-invite-shadow
  user-panels
    account-row
      account-input-pair
        mute-chevron
        mute-hover
      account-output-pair
        deafen-button
        deafen-chevron
      account-trigger
        account-presence-sr
        mana-leaf
        mana-text
        user-panel-avatar
      hover
      settings
        mana-leaf
app-title
  title-bar
    app-title
    bug-reporter
    inbox
    nav-back
    nav-forward
  title-bar-strip
emoji-picker-dialog
  emoji-picker-trap
    emoji-picker
      expression-picker-nav
        expression-picker-tabs
      expression-picker-panel
        gif-picker
  expression-picker-resize
frame-drag
layer
  layer-trap-user-settings
    a11y-announcer-host
      a11y-announcer-assertive
      a11y-announcer-polite
layers-tips
  mana-leaf
  tip-a11y
    mana-avatar
overlay-dialog
  overlay-trap-0
    member-activity-popout
      a11y-announcer-host
        a11y-announcer-assertive
        a11y-announcer-polite
      member-activity-badge
        member-activity-badge-a11y
        member-activity-badge-text
        member-activity-clock-timer
      member-activity-popout-art
      member-activity-popout-emoji-hover
        member-activity-popout-emoji
      member-activity-popout-faces
        mana-avatar
      member-activity-popout-more
      member-activity-popout-name
      member-activity-popout-picker-hover
        member-activity-popout-picker
      member-activity-popout-play
      member-activity-popout-title
      member-activity-reply
        member-activity-popout-share
        member-activity-reply-input
```

## Recording IDs yourself

The debug shell has an ID recorder: `POST /themes/elements {"record": true, "reset": true}`, use the app, then
`GET /themes/elements`, then `{"record": false}`. At the time of writing it is only in Sunbird's source (not the stable or
prerelease builds), so build `phoenix-loader` from the repository and preload it, as `scripts/dev-linux.sh` does. The shell
needs `SUNBIRD_DEVTOOLS=1` and the token in `<sunbird home>/debug-shell-token` as an `X-Sunbird-Token` header. The recording
holds container names only, but the same shell can run code in your session, so keep the token private.

## Layout notes

Found by coloring each panel and reloading (`POST /themes/reload` re-reads the active theme file, so this is a quick loop):

- The panels are not a simple flex row. `#sidebar-nav` keeps its right edge, so a left margin makes it narrower instead of
  moving it, and a width wider than its own pushes it over the chat. Its contents are laid out at a fixed width.
- `#chat-pane`, `#channel-header`, `#friends-main` and the asides take margins as you would expect, except that the side
  panels run to the window edge with their card inset inside, so a right margin on `#dm-profile-aside` does nothing. Style
  the card inside it (`#profile-theme`) instead.
- `#user-panels` spans under the server list and the channel list. A left margin puts the card under the
  channel list, but the box around it still lies over the server list and takes the clicks there. That box is
  `#app-body > div > #*user*` (its full ID is not recorded): `left: 82px; right: 0; width: auto` starts it after the server list.
- `bottom` on `#sidebar-nav` moves it up rather than resizing it. A percentage `height` resizes it, but leave it at `100%`:
  its lists already end where the user card's box starts.
- `#channels` has bottom padding for the user card that lies over it, as tall as the card is at the time. It shortens the
  list rather than adding room to scroll, so it is right only with `#sidebar-nav` at full height. Both lists follow the card as it
  grows in a call or a stream, a margin on `#user-panels` included.
- The bar for a voice disconnect is `#voice-conflict-notice` with `#voice-conflict` in it, which has the button `#voice-conflict-reconnect`.
  `#app-body > div > #*notice*` reaches it by its place. Its width is set, so gaps beside it are padding on the outer box.
- An open thread is `#thread-pane`, with `#thread-header` (`#thread-pane-heading`, `#thread-bell`, `#thread-close`) and a `#chat-pane` of
  its own in it, so a rule for `#chat-pane` reaches both chats and `#thread-pane #chat-pane` the thread's.
- `#rail-nav` is in a box without an ID that ends where the user card starts. `#app-body > node { height: 100%; min-height: 0; flex-shrink: 1; }`
  makes it full height (with `min-height: 100%` a notice bar pushes the bottom of everything else out of the window); a `height` on `#app-body > div` does not.
- There is no `calc()`, so spacing that depends on another value is a fixed number.
- The title bar paints before the panels, so the panels cover whatever of `#inbox` hangs below a short bar (`overflow:
  visible` on `#title-bar`, `#title-bar-strip` and `#app-title` changes nothing, and there is no `z-index`). The button sits
  in a `Clickable` wrapper with no ID, so its size cannot be set either.
- `:hover` reaches nothing inside its container, not even its own `::before`. To change those on hover, draw the hovered look on
  the container with `opacity: 0`, set `opacity: 1` on `:hover`, and draw the normal look on a container behind it.
- An icon can be text: a font the theme brings, used with `font-family` on `::before`, draws at any size and color.
- `content` takes a literal character, not an escape (`"☾"`, not `"\263E"`).
- A `@param` switch is `1` or `0` and a select is its picked text, and both work inside property values, so
  `opacity: var(--param-x)` and `border-radius: var(--param-round)` make a setting out of a rule.
- An added `::before` or `::after` box takes `left` and `top` but no margin. With a round `border-radius` it is a circle.
- `#home-face svg { display: none }` misses the logo on Discord builds from 2026-12-11; `#home-face > div { opacity: 0 }` hides it.
- The gaps between panels show `#app-body`'s background beside the channel list only. Around the chat and the side panels
  they show containers with no ID that paint `background-base-lower`. Recolor those with `background-tint` on
  `#app-body > div:not([id])` and the two levels below it: a `background` there also covers the end of a server list made
  taller than its row.
- `--app-frame-border` is the outline around everything beside the server list.
- `#member-list-aside` ignores its bottom margin as well as its right one. A `height` of `97%` leaves the gap.
- User settings: `#user-settings-sidebar-landmark` is the whole left column, `#user-settings-sidebar` the list in it, and each
  row is `#*-list-item`. The open row is wrapped in a `div` of its own (`> div:first-child`), which tells it from the others.
  The page is `#user-settings-content`.
- In a DM call `#dm-call-player-content` is the black box, and `#channel-header` is inside it, so
  `#dm-call-player-content #channel-header` styles the bar during calls only.
