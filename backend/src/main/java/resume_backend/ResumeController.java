
package resume_backend;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/resume")
public class ResumeController {

    private final GeminiService geminiService;

    public ResumeController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/analyze")
    public String analyzeResume(@RequestBody Map<String, String> data) {

        String resumeText = data.get("resumeText");

        if (resumeText == null || resumeText.isBlank()) {
            return "Please provide resume text.";
        }

        String prompt = """
        You are an expert resume reviewer.

        Analyze this resume for an entry-level software developer role.

        Return ONLY valid JSON. Do not use markdown or code fences.

        Use exactly this structure:

        {
          "score": 75,
          "overallFeedback": "Your overall assessment",
          "strengths": [
            "Strength 1",
            "Strength 2"
          ],
          "missingSkills": [
            "Skill 1",
            "Skill 2"
          ],
          "suggestions": [
            "Suggestion 1",
            "Suggestion 2",
            "Suggestion 3"
          ]
        }

        Rules:
        - Score must be an integer between 0 and 100.
        - Evaluate only information present in the resume.
        - Give realistic feedback for a fresher.
        - Do not invent qualifications or experience.
        - Keep suggestions practical and specific.

        Resume:
        """ + resumeText;

        return geminiService.generateResponse(prompt);
    }
}
