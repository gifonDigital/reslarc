// src/app/api/subscribe/route.ts

import { NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import { transporter, emailFrom } from "@/lib/nodemailer"

const DB_NAME = process.env.MONGODB_DB || "reslarc" // Change this to your actual DB name
const COLLECTION_NAME = "newsletter_subscriptions"

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 },
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Invalid email format" },
        { status: 400 },
      )
    }

    // Connect to MongoDB
    const client = await clientPromise
    const db = client.db(DB_NAME)
    const subscriptionsCollection = db.collection(COLLECTION_NAME)

    // Check if email already exists
    const existingSubscription = await subscriptionsCollection.findOne({
      email,
    })
    if (existingSubscription) {
      return NextResponse.json(
        { message: "Email already subscribed" },
        { status: 409 },
      )
    }

    // Save to database
    const result = await subscriptionsCollection.insertOne({
      email,
      subscribedAt: new Date(),
      status: "active",
    })

    // Send confirmation email
    try {
      await transporter.sendMail({
        from: emailFrom,
        to: email,
        subject: "Welcome to The RESLARC Newsletter!",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #d4af37;">Welcome to The RESLARC Newsletter!</h1>
            <p>Thank you for subscribing to <strong>The RESLARC Newsletter</strong>.</p>
            <p>You'll receive the latest updates on geospatial intelligence, policy insights, and innovations directly in your inbox.</p>
            <p>Stay ahead of the curve with expert analysis and thought leadership pieces.</p>
            <br>
            <p>Best regards,<br>The RESLARC Team</p>
          </div>
        `,
      })
    } catch (emailError) {
      console.error("Failed to send confirmation email:", emailError)
      // Don't fail the subscription if email fails
    }

    return NextResponse.json(
      { message: "Successfully subscribed!", id: result.insertedId },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("Subscription error:", error)
    return NextResponse.json(
      { message: "Internal server error", error: error.message }, // Send the error to the client for debugging
      { status: 500 },
    )
  }
}
