# app/services/email_generator_service.rb

class EmailGeneratorService
  GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta"

  def initialize(params)
    @recipient_type = params[:recipient_type]
    @purpose = params[:purpose]
    @tone = params[:tone]
    @context = params[:context]
  end

  def call
    api_key = ENV["GEMINI_API_KEY"]

    return { error: "GEMINI_API_KEY not set" } unless api_key.present?

    response = Faraday.post(
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=#{api_key}"
    ) do |req|
      req.headers["Content-Type"] = "application/json"
      req.body = {
        contents: [
          {
            parts: [
              { text: build_prompt }
            ]
          }
        ]
      }.to_json
    end

    return { error: "Unauthorized (401)" } if response.status == 401
    return { error: "Rate limit (429)" } if response.status == 429
    return { error: "API error #{response.status}: #{response.body}" } if response.status >= 400

    parsed = JSON.parse(response.body)

    text = parsed.dig("candidates", 0, "content", "parts", 0, "text")
    # Debugger removed


    # Remove markdown formatting like ```json ... ```
    clean_text = text.gsub(/```json|```/, "").strip

    # Extract only JSON portion safely
    json_start = clean_text.index("{")
    json_end   = clean_text.rindex("}")

    if json_start && json_end
      clean_text = clean_text[json_start..json_end]
    end

   JSON.parse(clean_text)


  rescue JSON::ParserError
    { error: "Invalid JSON from Gemini" }
  rescue => e
    { error: e.message }
  end

  private

  def build_prompt
    <<~PROMPT
    You are a professional email writing assistant.

    Write a #{@tone} email to a #{@recipient_type}.

    Purpose: #{@purpose}
    Additional context: #{@context}

    Return response strictly in JSON format:
    {
      "subject": "Email subject here",
      "body": "Email body here"
    }
    PROMPT
  end
end
