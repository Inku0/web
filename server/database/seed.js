import {genSalt, hash} from "bcrypt";

import pool from "./database.js";

const users = [
  { email: "orange@cat.org", password: "Pa__123cat", profilePic: "/src/assets/orange-cat.svg" },
  { email: "american@cat.org", password: "Pa__124cat", profilePic: "/src/assets/american-shorthair-cat.svg" },
  { email: "sam@cat.org", password: "Pa__125cat", profilePic: "/src/assets/general-cat.svg" },
  { email: "maine@cat.org", password: "Pa__126cat", profilePic: "/src/assets/maine-coon-cat.svg" },
  { email: "calico@cat.org", password: "Pa__127cat", profilePic: "/src/assets/calico-cat.svg" },
  { email: "siamese@cat.org", password: "Pa__128cat", profilePic: "/src/assets/siamese-cat.svg" },
  { email: "smarty@cat.org", password: "Pa__129cat", profilePic: "/src/assets/smart-cat.svg" },
  { email: "yellow@cat.org", password: "Pa__130cat", profilePic: "/src/assets/yellow-cat.svg" },
  { email: "definitely@cat.org", password: "Pa__131cat", profilePic: "/src/assets/me.svg" },
];

const posts = [
  {
    email: "orange@cat.org",
    feeling: "confused",
    date: "2026-09-01",
    body: "Is everybody at class?",
    bodyPic: null,
    likes: 0,
  },
  {
    email: "american@cat.org",
    feeling: "happy",
    date: "2026-09-03",
    body: "Tired of studying? Join us at the UT run club with a DJ, so you can get a head start on partying.",
    bodyPic: "/src/assets/images/DJ_running.png",
    likes: 0,
  },
  {
    email: "sam@cat.org",
    feeling: "excited",
    date: "2026-09-02",
    body: "Want some FREE EAPs? Click the link below, log in, and there you go :D https://www.FREEEAPNOSCAM.com",
    bodyPic: null,
    likes: 0,
  },
  {
    email: "maine@cat.org",
    feeling: "blessed",
    date: "2026-09-04",
    body: "Schoolwork is getting hard. Did some retail therapy to pick me up :D",
    bodyPic: "/src/assets/images/balencies.webp",
    likes: 0,
  },
  {
    email: "calico@cat.org",
    feeling: "business",
    date: "2026-09-04",
    body: "Want to make some quick and easy money? I'll buy your car (in any condition) from you every day, every time. Call me +372123456789",
    bodyPic: "/src/assets/images/auto.avif",
    likes: 0,
  },
  {
    email: "siamese@cat.org",
    feeling: "rich",
    date: "2026-10-17",
    body: "Recycling? NO! It's called liquidating assets.",
    bodyPic: "/src/assets/images/cans.jpeg",
    likes: 0,
  },
  {
    email: "smarty@cat.org",
    feeling: "tired",
    date: "2026-10-25",
    body: "Forgot that the daylight saving ended today, could have slept for an hour more.",
    bodyPic: null,
    likes: 0,
  },
  {
    email: "yellow@cat.org",
    feeling: "worried",
    date: "2026-11-01",
    body: "Happy Halloween! Make sure, that you check your candy, found this in mine :(",
    bodyPic: "/src/assets/images/candy.avif",
    likes: 0,
  },
  {
    email: "sam@cat.org",
    feeling: "hopeful",
    date: "2026-11-01",
    body: "Any recommendations for a good barber in Tartu? ASAP",
    bodyPic: null,
    likes: 0,
  },
  {
    email: "definitely@cat.org",
    feeling: "good",
    date: "2026-11-01",
    body: "Today's mood",
    bodyPic: "/src/assets/images/cat.webp",
    likes: 0,
  },
];

export const seedDb = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN"); // starts a transaction

    const userIds = new Map();

    for (const user of users) {
      const salt = await genSalt();
      const bcryptPassword = await hash(user.password, salt);
      const result = await client.query(
        `INSERT INTO users (email, password, profile_pic)
         VALUES ($1, $2, $3)
         ON CONFLICT (email) DO UPDATE
           SET profile_pic = EXCLUDED.profile_pic
         RETURNING id`,
        [user.email, bcryptPassword, user.profilePic],
      );

      userIds.set(user.email, result.rows[0].id);
    }

    for (const post of posts) {
      const userId = userIds.get(post.email);
      if (!userId) {
        throw new Error(`No seed user found for ${post.email}`);
      }

      await client.query(
        `INSERT INTO posts (user_id, feeling, date, body, body_pic, likes)
         SELECT $1, $2, $3, $4, $5, $6
         WHERE NOT EXISTS (SELECT 1
                           FROM posts
                           WHERE user_id = $1
                             AND date = $3
                             AND body = $4)`,
        [userId, post.feeling, post.date, post.body, post.bodyPic, post.likes],
      );
    }

    await client.query("COMMIT"); // commits the started transaction
    console.log("seeded the database with example posts and users");
  } catch (error) {
    await client.query("ROLLBACK"); // rolls back any changes made during the transaction
    throw error;
  } finally {
    client.release();
  }
}
