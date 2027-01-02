# frozen_string_literal: true

SimpleCaptcha.setup do |sc|
  # On Windows, "convert" resolves to the system convert.exe. Use ImageMagick's convert.cmd shim.
  sc.image_magick_path = "C:/ImageMagick" if Gem.win_platform? && File.exist?("C:/ImageMagick/convert.cmd")
  sc.image_size = AppConfig.settings.captcha.image_size
  sc.length = [1, [AppConfig.settings.captcha.captcha_length.to_i, 12].min].max
  sc.image_style = AppConfig.settings.captcha.image_style
  sc.distortion = AppConfig.settings.captcha.distortion
end
