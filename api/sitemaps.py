from django.contrib.sitemaps import Sitemap

class StaticViewSitemap(Sitemap):
    changefreq = "daily"
    priority = 0.8

    def items(self):
        return [
            ('', 0.8),
            ('/osago', 0.8),
            ('/zelena-karta', 0.8),
            ('/turystychna', 0.8),
        ]

    def location(self, item):
        return item[0]
