# frozen_string_literal: true

# The picture shown when somebody shares a link. Projects use their cover, and
# everything else uses the default in _config.yml. SVG covers are skipped,
# because most sites and apps can't show those in a preview.
Jekyll::Hooks.register [:pages, :documents], :pre_render do |item, payload|
  cover = item.data["cover"].to_s
  next if cover.empty? || cover.downcase.end_with?(".svg")

  item.data["image"] = cover
  payload["page"]["image"] = cover if payload["page"].is_a?(Hash)
end
