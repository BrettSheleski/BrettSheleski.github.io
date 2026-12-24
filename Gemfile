source "https://rubygems.org"

# Exact versions, so the site builds the same here and on GitHub.
gem "jekyll", "4.4.1"
gem "jekyll-sass-converter", "3.1.0"

# Bootstrap 5.3 is written for Dart Sass 1.x, so don't move this to 2.x
# until Bootstrap supports it.
gem "sass-embedded", "1.109.0"

# Jekyll needs this, and Ruby 3.4 no longer includes it.
gem "bigdecimal", "4.1.4"

group :jekyll_plugins do
  gem "jekyll-feed", "0.18.0"
  gem "jekyll-redirect-from", "0.17.0"
  gem "jekyll-seo-tag", "2.9.1"
  gem "jekyll-sitemap", "1.4.0"
end

# Notices file changes quickly on Windows while previewing.
gem "wdm", "0.2.0", platforms: %i[windows]
