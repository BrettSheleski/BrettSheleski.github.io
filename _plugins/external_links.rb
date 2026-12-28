# frozen_string_literal: true

require "uri"

# Makes every link to another site open in a new tab, on every page, however
# the link was written. A link that already has a target is left alone.
module ExternalLinks
  LINK = /<a\s[^>]*?href="(https?:\/\/[^"]+)"[^>]*>/i

  def self.update(html, own_hosts)
    html.gsub(LINK) do |tag|
      host = Regexp.last_match(1)[%r{\Ahttps?://([^/:?#]+)}i, 1].to_s.downcase
      next tag if own_hosts.include?(host) || tag.match?(/\starget=/i)

      tag.sub(/<a\s/i, '<a target="_blank" rel="noopener" ')
    end
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  next unless item.output_ext == ".html" && item.output

  own_hosts = ["brett.sheleski.com", "localhost", URI(item.site.config["url"].to_s).host].compact
  item.output = ExternalLinks.update(item.output, own_hosts)
end
