import { Router } from "express";
import { prisma } from "../util/prisma.js";
import { Prisma } from "../generated/prisma/client.js";

const router = Router();

// GET all users
router.get("/", async (req, res) => {
	try {
		const users = await prisma.user.findMany()
  	res.json(users)
	} catch (err) {
		console.error(err)
		res.status(500).json({ error: 'Unable to fetch users.' })
	}
})

// GET specific user
router.get("/:id", async (req, res) => {
	try {
		const id = +req.params.id

		if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "Invalid user ID." });


		const user = await prisma.user.findUnique({ where: { id: id}})

		if (!user) return res.status(404).json({ error: 'User not found.' })
		res.json(user)
	} catch (err) {
		console.error(err)
		res.status(500).json({ error: 'Unable to fetch user.' })
	}
})

// POST new user
router.post("/", async (req, res) => {
	try {
		const { username, email } = req.body
		const validated = {
			username: username,
			email: email
		}
		const user = await prisma.user.create({ data: validated })
		res.status(201).json(user)
	} catch (err) {
		console.error(err);
    res.status(500).json({ error: "Unable to create user." });
	}
})

// PATCH specific user
router.patch("/:id", async (req, res) => {
	try {
		const id = +req.params.id

		if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "Invalid user ID." });

		const { username, email } = req.body

		const user = await prisma.user.update({
			where: { id },
			data: { username, email}
		})

		res.json(user)
	} catch (err) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return res.status(404).json({ error: "User not found." });
		}
		console.error(err);
		res.status(500).json({ error: "Failed to update user" })
	}
})

// DELETE specific user 
router.delete("/:id", async (req, res) => {
	try {
		const id = +req.params.id

		if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "Invalid user ID." });

		await prisma.user.delete({ where: { id } })

    res.sendStatus(204);
  } catch (err) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return res.status(404).json({ error: "User not found." });
		}
		console.error(err);
    res.status(500).json({ error: "Failed to delete user" });
	}
})

export default router