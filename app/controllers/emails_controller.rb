class EmailsController < ApplicationController
  def new
    @email = {}
  end

  def create
    # Permit parameters similarly to API controller
    permitted = params.permit(:recipient_type, :purpose, :tone, :context, :model, :api_key)
    result = EmailGeneratorService.new(permitted.to_h).call

    if result.is_a?(Hash) && result[:error].present?
      @error = result[:error]
      @email = permitted.to_h
    else
      # If service returned parsed JSON (subject/body) or a raw string, normalize
      @result = result
      @email = permitted.to_h
    end
    render :new
  rescue => e
    @error = e.message
    @email = params.to_unsafe_h
    render :new
  end

  def show
    # Show route is not used for persistent storage in this simple UI
    redirect_to new_email_path
  end
end
