from django.contrib import admin
from django.urls import path, include
from django.contrib.sitemaps.views import sitemap
from api.sitemaps import StaticViewSitemap
from django.views.generic import TemplateView

sitemaps = {
    'static': StaticViewSitemap,
}

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),

    path('osago/', TemplateView.as_view(template_name='index.html')),
    path('zelena-karta/', TemplateView.as_view(template_name='index.html')),
    path('turystychna/', TemplateView.as_view(template_name='index.html')),

    path('sitemap.xml', sitemap, {'sitemaps': sitemaps}, name='django.contrib.sitemaps.views.sitemap'),
    path('robots.txt', TemplateView.as_view(template_name="robots.txt", content_type="text/plain")),

    path('', include('frontend.urls')),
]
