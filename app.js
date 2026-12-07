
import express from "express";
import mongoose from "mongoose";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection

mongoose.connect("mongodb://127.0.0.1:27017/movieDB")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.log("Database Error:", error);
    });

// Schema

const movieSchema = mongoose.Schema({
    title: String,
    genre: String,
    director: String
});

// Model

const movie = mongoose.model("movie", movieSchema);

// Home Page

app.get("/", (req, res) => {
    res.json({
        msg: "Home Page"
    });
});

// 1. ADD MOVIES

app.post("/addmovie", async (req, res) => {
    try {
        const moviedata = await movie.create(req.body);

        res.status(201).json({
            msg: "Movie Added Successfully!",
            data: moviedata
        });
    } catch (error) {
        res.status(500).json({
            msg: "Error Adding Movie",
            error: error.message
        });
    }
});

// 2. GET ALL MOVIES

app.get("/getmovies", async (req, res) => {
    try {
        const moviedata = await movie.find();

        res.json({
            msg: "All Movies",
            data: moviedata
        });
    } catch (error) {
        res.status(500).json({
            msg: "Error Fetching Movies",
            error: error.message
        });
    }
});

// 3. GET SPECIFIC MOVIE

app.get("/getmovie", async (req, res) => {
    try {
        const moviedata = await movie.findOne({
            title: req.query.title
        });

        if (!moviedata) {
            return res.json({
                msg: "Movie Not Found!"
            });
        }

        res.json({
            msg: "Movie Found",
            data: moviedata
        });
    } catch (error) {
        res.status(500).json({
            msg: "Error Fetching Movie",
            error: error.message
        });
    }
});

// 4. UPDATE SPECIFIC MOVIE

app.put("/updatemovie", async (req, res) => {
    try {
        const updatemovie = await movie.findByIdAndUpdate(
            req.body.id,
            req.body.newData,
            { new: true, runValidators: true }
        );

        if (!updatemovie) {
            return res.json({
                msg: "MOVIE NOT FOUND!"
            });
        }

        res.json({
            msg: "Movie Updated Successfully",
            data: updatemovie
        });
    } catch (error) {
        res.status(500).json({
            msg: "Error Updating Movie",
            error: error.message
        });
    }
});

// 5. DELETE MOVIE

app.delete("/deletemovie", async (req, res) => {
    try {
        const deletemovie = await movie.findByIdAndDelete(
            req.body.id
        );

        if (!deletemovie) {
            return res.json({
                msg: "MOVIE NOT FOUND!"
            });
        }

        res.json({
            msg: "Movie Deleted Successfully",
            data: deletemovie
        });
    } catch (error) {
        res.status(500).json({
            msg: "Error Deleting Movie",
            error: error.message
        });
    }
});

// Server Start

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});
