import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

// GET - Fetch user by clerkId
export async function GET(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const clerkId = searchParams.get("clerkId");

    if (!clerkId) {
      return NextResponse.json({ error: "Missing clerkId" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("users")
      .select()
      .eq("clerk_id", clerkId)
      .single();

    if (error && error.code !== "PGRST116") {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data || {});
  } catch (err) {
    console.error("GET API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST - Create new user (onboarding)
export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { clerkId, email, phone } = await req.json();

    console.log("Creating user:", { clerkId, email, phone });

    // Check if user already exists
    const { data: existingUser, error: fetchError } = await supabase
      .from("users")
      .select()
      .eq("clerk_id", clerkId)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("Fetch error:", fetchError);
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    if (existingUser) {
      // Update phone if user exists
      const { error } = await supabase
        .from("users")
        .update({ phone, updated_at: new Date().toISOString() })
        .eq("clerk_id", clerkId);

      if (error) {
        console.error("Update error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    } else {
      // Create new user
      const { error } = await supabase.from("users").insert({
        clerk_id: clerkId,
        email: email,
        phone: phone,
      });

      if (error) {
        console.error("Insert error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("POST API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// PUT - Update user phone (profile page)
export async function PUT(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { clerkId, phone } = await req.json();

    console.log("Updating user phone:", { clerkId, phone });

    const { error } = await supabase
      .from("users")
      .update({ phone, updated_at: new Date().toISOString() })
      .eq("clerk_id", clerkId);

    if (error) {
      console.error("Update error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PUT API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
