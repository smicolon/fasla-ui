import type { Meta, StoryObj } from "@storybook/react"
import { fn } from "@storybook/test"
import { AuthCenteredCardSignIn, authCenteredCardSignInCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-centered-card-sign-in/AuthCenteredCardSignIn"
import { AuthSocialFirstSignIn, authSocialFirstSignInCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-social-first-sign-in/AuthSocialFirstSignIn"
import { AuthMinimalCenteredSignIn, authMinimalCenteredSignInCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-minimal-centered-sign-in/AuthMinimalCenteredSignIn"
import { AuthTabbedSignInSignUp, authTabbedSignInSignUpCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-tabbed-sign-in-sign-up/AuthTabbedSignInSignUp"
import { AuthForgotPassword, authForgotPasswordCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-forgot-password/AuthForgotPassword"
import { AuthPhotoBackgroundSignIn, authPhotoBackgroundSignInCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-photo-background-sign-in/AuthPhotoBackgroundSignIn"
import { AuthWaitlistEarlyAccess, authWaitlistEarlyAccessCopy } from "../../../../../packages/fasla-ui/registry/blocks/auth-waitlist-early-access/AuthWaitlistEarlyAccess"
import { authExample } from "./authentications-examples"
import { authenticationsArgTypes, authenticationsViewports, localeOf } from "./authentications-story-kit"

/**
 * Authentications: the 26 Types of the Figma set, one block each. Fourteen
 * are ways in, from a sign-in card to a passkey; the other twelve are the
 * steps that follow, from a code to a locked session. Viewport, direction and
 * theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the 26 Figma Types only. The extra
 * states (pending, failure, no photo) are tagged `!dev` and `!autodocs`:
 * hidden from both, but still built, so tests and visual checks reach them by
 * id. The tags are written out on each story, as the indexer reads them
 * statically.
 */
const meta: Meta = {
  title: "Blocks/Authentications",
  parameters: {
    layout: "fullscreen",
    viewport: { viewports: authenticationsViewports },
    // The examples pass logo elements; the source panel shows the story's code instead of a serialised tree.
    docs: { source: { type: "code" } },
  },
  tags: ["autodocs"],
}

export default meta

type StoryContext = { globals: { direction?: string } }
type BlockCopy = Parameters<typeof authExample>[2]

/** The language from the toolbar, plus the example's logo, photos and avatars (shared with the docs site). */
const example = (slug: string, context: StoryContext, copy?: object) => ({
  locale: localeOf(context),
  ...authExample(slug, localeOf(context), copy as BlockCopy),
})

// Stand-ins for the callbacks that would reach an app's server, so each
// action shows its pending state and its result.

/** Settles after a moment, so a button shows its pending state before its result. */
const settleSoon = () => new Promise<void>((resolve) => setTimeout(resolve, 1200))

/** Rejects after a moment: the error state. */
const failSoon = () => new Promise<void>((_, reject) => setTimeout(() => reject(new Error("rejected")), 1200))

/** Never settles: holds the pending state. */
const never = () => new Promise<void>(() => {})

// Ways in

export const CenteredCardSignIn: StoryObj<typeof AuthCenteredCardSignIn> = {
  name: "Centered Card Sign In",
  argTypes: authenticationsArgTypes(AuthCenteredCardSignIn, authCenteredCardSignInCopy),
  args: { onSubmit: fn(), onProviderSelect: fn() },
  render: (args, context) => (
    <AuthCenteredCardSignIn {...example("auth-centered-card-sign-in", context, authCenteredCardSignInCopy)} {...args} />
  ),
}

/** Send the form: the button shows its spinner, then the error line. */
export const CenteredCardSignInError: StoryObj<typeof AuthCenteredCardSignIn> = {
  name: "Centered Card Sign In: error",
  tags: ["!dev", "!autodocs"],
  args: { onSubmit: failSoon },
  render: (args, context) => (
    <AuthCenteredCardSignIn {...example("auth-centered-card-sign-in", context, authCenteredCardSignInCopy)} {...args} />
  ),
}

/** Press a provider: it shows its spinner and the rest of the column dims. */
export const SocialFirstSignIn: StoryObj<typeof AuthSocialFirstSignIn> = {
  name: "Social-First Sign In",
  argTypes: authenticationsArgTypes(AuthSocialFirstSignIn, authSocialFirstSignInCopy, ["legalLabel"]),
  args: { onSubmit: fn(), onProviderSelect: fn() },
  render: (args, context) => <AuthSocialFirstSignIn {...example("auth-social-first-sign-in", context, authSocialFirstSignInCopy)} {...args} />,
}
/** A provider that never settles: its spinner holds and the rest of the column dims. */
export const SocialFirstSignInPending: StoryObj<typeof AuthSocialFirstSignIn> = {
  name: "Social-First Sign In (provider pending)",
  tags: ["!dev", "!autodocs"],
  render: (args, context) => <AuthSocialFirstSignIn {...example("auth-social-first-sign-in", context, authSocialFirstSignInCopy)} onProviderSelect={never} {...args} />,
}

export const MinimalCenteredSignIn: StoryObj<typeof AuthMinimalCenteredSignIn> = {
  name: "Minimal Centered Sign In",
  argTypes: authenticationsArgTypes(AuthMinimalCenteredSignIn, authMinimalCenteredSignInCopy, ["showPassword", "hidePassword"]),
  args: { onSubmit: fn() },
  render: (args, context) => <AuthMinimalCenteredSignIn {...example("auth-minimal-centered-sign-in", context, authMinimalCenteredSignInCopy)} {...args} />,
}

/** Type a password: the meter and the checklist follow it. */
export const TabbedSignInSignUp: StoryObj<typeof AuthTabbedSignInSignUp> = {
  name: "Tabbed Sign In / Sign Up",
  argTypes: authenticationsArgTypes(AuthTabbedSignInSignUp, authTabbedSignInSignUpCopy, [
    "tabsLabel",
    "nameLabel",
    "namePlaceholder",
    "newPasswordPlaceholder",
    "signUpLabel",
  ]),
  args: { onSignIn: fn(), onSignUp: fn(), onProviderSelect: fn(), onTabChange: fn() },
  render: (args, context) => (
    <AuthTabbedSignInSignUp {...example("auth-tabbed-sign-in-sign-up", context, authTabbedSignInSignUpCopy)} {...args} />
  ),
}

/** Opens on the Sign up tab. */
export const TabbedSignInSignUpSignUp: StoryObj<typeof AuthTabbedSignInSignUp> = {
  name: "Tabbed Sign In / Sign Up: sign up",
  tags: ["!dev", "!autodocs"],
  render: (args, context) => (
    <AuthTabbedSignInSignUp {...example("auth-tabbed-sign-in-sign-up", context, authTabbedSignInSignUpCopy)} defaultTab="sign-up" {...args} />
  ),
}

/** Send the form: the button shows its spinner, then "Link sent". */
export const PhotoBackgroundSignIn: StoryObj<typeof AuthPhotoBackgroundSignIn> = {
  name: "Photo Background Sign In",
  argTypes: authenticationsArgTypes(AuthPhotoBackgroundSignIn, authPhotoBackgroundSignInCopy, ["showPassword", "hidePassword"]),
  args: { onSubmit: fn(), onProviderSelect: fn() },
  render: (args, context) => <AuthPhotoBackgroundSignIn {...example("auth-photo-background-sign-in", context, authPhotoBackgroundSignInCopy)} {...args} />,
}
/** No photo: the backdrop is the muted placeholder. */
export const PhotoBackgroundSignInNoPhoto: StoryObj<typeof AuthPhotoBackgroundSignIn> = {
  name: "Photo Background Sign In (no photo)",
  tags: ["!dev", "!autodocs"],
  render: (args, context) => (
    <AuthPhotoBackgroundSignIn {...example("auth-photo-background-sign-in", context, authPhotoBackgroundSignInCopy)} image={undefined} {...args} />
  ),
}

/** Type a number: it groups as you type, and Send turns on once it is complete. */
export const WaitlistEarlyAccess: StoryObj<typeof AuthWaitlistEarlyAccess> = {
  name: "Waitlist Early Access",
  argTypes: authenticationsArgTypes(AuthWaitlistEarlyAccess, authWaitlistEarlyAccessCopy, ["successHeading", "successPositionLabel"]),
  args: { onSubmit: fn(() => new Promise<{ position: number }>((resolve) => setTimeout(() => resolve({ position: 2481 }), 1200))) },
  render: (args, context) => <AuthWaitlistEarlyAccess {...example("auth-waitlist-early-access", context, authWaitlistEarlyAccessCopy)} {...args} />,
}


// Next steps

/** The resend button counts down for real; at zero it can be pressed. */
export const ForgotPassword: StoryObj<typeof AuthForgotPassword> = {
  name: "Forgot Password",
  argTypes: authenticationsArgTypes(AuthForgotPassword, authForgotPasswordCopy, ["sentLabel"]),
  args: { onSubmit: fn(settleSoon) },
  render: (args, context) => <AuthForgotPassword {...example("auth-forgot-password", context, authForgotPasswordCopy)} {...args} />,
}

export const ForgotPasswordError: StoryObj<typeof AuthForgotPassword> = {
  name: "Forgot Password: send fails",
  tags: ["!dev", "!autodocs"],
  argTypes: authenticationsArgTypes(AuthForgotPassword, authForgotPasswordCopy, ["sentLabel"], ["error"]),
  args: { onSubmit: failSoon },
  render: (args, context) => <AuthForgotPassword locale={localeOf(context)} {...args} />,
}

/** Type two different passwords and leave the second field: it says they don't match. */
