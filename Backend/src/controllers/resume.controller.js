import Resume from "../models/Resume.js";
import User from "../models/User.js";
import { PDFParse } from "pdf-parse";
import { rewriteResume, calculateATSScore } from "../services/gemini.service.js";
import { generatePDF } from "../services/puppeteer.service.js";

// POST /api/resume  — create blank resume
export const createResume = async (req, res) => {
  try {
    const resume = await Resume.create({
      userId: req.user._id,
      title: req.body.title || "Untitled Resume",
    });
    await User.findByIdAndUpdate(req.user._id, { $inc: { resumeCount: 1 } });
    res.status(201).json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/resume  — list user's resumes
export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .select("title atsScore status template createdAt updatedAt")
      .sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/resume/:id  — get single resume
export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/resume/:id  — update resume fields
export const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/resume/:id
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    await User.findByIdAndUpdate(req.user._id, { $inc: { resumeCount: -1 } });
    res.json({ message: "Resume deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/resume/:id/upload-raw — store raw plain-text resume
export const uploadRawText = async (req, res) => {
  try {
    const { rawText } = req.body;
    if (!rawText) return res.status(400).json({ message: "rawText is required" });
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { rawText, status: "draft" },
      { new: true }
    );
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/resume/:id/upload-pdf — parse PDF and store extracted text
export const uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "PDF file is required" });
    }

    // Extract text from the uploaded PDF buffer
    const parser = new PDFParse({ data: req.file.buffer });
    const data = await parser.getText();
    const rawText = data.text?.trim();
    await parser.destroy();

    if (!rawText) {
      return res.status(422).json({ message: "Could not extract text from PDF. Try pasting the text manually." });
    }

    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { rawText, status: "draft" },
      { new: true }
    );
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    res.json({ message: "PDF parsed successfully", rawText, resume });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/resume/:id/rewrite — AI-powered resume rewrite
export const rewriteResumeHandler = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    if (!resume.rawText) {
      return res.status(400).json({ message: "Upload your resume text first via /upload-raw or /upload-pdf" });
    }

    if (!resume.jdAnalysis?.keywords?.length) {
      return res.status(400).json({ message: "Analyze a Job Description first via /api/jd/:id/analyze" });
    }

    // Call Gemini Resume Rewrite Agent
    const rewrittenData = await rewriteResume(resume.rawText, resume.jdAnalysis);

    // Calculate ATS score from rewritten text
    const rewrittenText = JSON.stringify(rewrittenData);
    const atsScore = calculateATSScore(rewrittenText, resume.jdAnalysis);

    resume.rewrittenData = rewrittenData;
    resume.atsScore = atsScore;
    resume.status = "rewritten";
    await resume.save();

    res.json({
      message: "Resume rewritten successfully",
      atsScore,
      rewrittenData,
      resumeId: resume._id,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/resume/:id/export — generate and return PDF
export const exportResumePDF = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    if (resume.status !== "rewritten" && !resume.rewrittenData) {
      return res.status(400).json({ message: "Resume must be rewritten by AI before exporting" });
    }

    const templateName = resume.template || "classic";
    const pdfBuffer = await generatePDF(resume.rewrittenData, templateName);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Length": pdfBuffer.length,
      "Content-Disposition": `attachment; filename="${resume.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() || "resume"}.pdf"`,
    });

    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
