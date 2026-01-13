import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-secondary border border-border",
            headerTitle: "text-foreground",
            headerSubtitle: "text-muted",
            formFieldLabel: "text-foreground",
            formFieldInput: "bg-background border-border text-foreground",
            formButtonPrimary: "bg-primary hover:opacity-90",
            footerActionLink: "text-primary hover:text-primary",
            socialButtonsBlockButton:
              "bg-secondary border-border text-foreground",
            socialButtonsBlockButtonText: "text-foreground",
            dividerLine: "bg-border",
            dividerText: "text-muted",
          },
        }}
      />
    </div>
  );
}
