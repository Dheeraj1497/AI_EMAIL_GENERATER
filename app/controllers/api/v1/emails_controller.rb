class Api::V1::EmailsController < ApplicationController


  skip_before_action :verify_authenticity_token

  def create
    result = EmailGeneratorService.new(email_params).call

    render json: result
  rescue => e
    render json: { error: e.message }, status: :unprocessable_entity
  end

  private

  def email_params
    params.permit(:recipient_type, :purpose, :tone, :context, :model, :api_key)
  end
end
