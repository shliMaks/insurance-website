from django.urls import path
from .views import *
from django.contrib.sitemaps.views import sitemap
from api.sitemaps import StaticViewSitemap

sitemaps = {
    'static': StaticViewSitemap,
}

urlpatterns = [
    path('osago-insurances', OsagoInsuranceView.as_view()),
    path('get-osago-insurance', GetOsagoInsurance.as_view()),
    path('get-osago-insurance-data', GetOsagoInsuranceData.as_view()),

    path('cities', AllCitiesView.as_view()),
    path('get-zone', GetCityCompany.as_view()),

    path('cars', OsagoCharacteristicsView.as_view()),
    path('get-car', GetOsagoCharacteristics.as_view()),

    path('texts', AllTextsView.as_view()),
    path('get-text', GetText.as_view()),

    path('customer-info-osago', CustomerInfoOsagoView.as_view()),
    path('create-customer-info-osago', CreateCustomerInfoOsago.as_view()),

    path('customer-info-zelena-karta', CustomerInfoZelenaKartaView.as_view()),
    path('create-customer-info-zelena-karta', CreateCustomerInfoZelenaKarta.as_view()),

    path('insurance-description', InsuranceDescriptionView.as_view()),
    path('get-insurance-description', GetInsuranceDescription.as_view()),

    path('get-zelena-karta-insurance-data', GetZelenaKartaInsuranceData.as_view()),
    path('zelena-karta-insurances', ZelenaKartaInsuranceView.as_view()),
    path('get-zelena-karta-insurance', GetZelenaKartaInsurance.as_view()),

    path('create-customer-info-turystychna', CreateCustomerInfoTurystychna.as_view()),
    path('create-travelers-turystychna', AddTravelersToTurystychnaInsurance.as_view()),

    # path('sitemap.xml', sitemap, {'sitemaps': sitemaps}, name='django.contrib.sitemaps.views.sitemap'),

    path('api/set-csrf-cookie/', set_csrf_cookie, name='set_csrf_cookie'),
]

