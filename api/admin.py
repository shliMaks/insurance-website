from django.contrib import admin
from .models import *
from import_export.admin import ImportExportModelAdmin


class InsuredPersonInline(admin.TabularInline):
    model = TurystychnaTraveler
    extra = 0

class TurystychnaInsuranceAdmin(admin.ModelAdmin):
    inlines = [InsuredPersonInline]
    list_display = ('id', 'countries', 'duration', 'onetime', 'sport', 'activeHoliday')
    search_fields = ('countries',)


admin.site.register(OsagoInsurance, ImportExportModelAdmin)
admin.site.register(ZelenaKartaInsurance, ImportExportModelAdmin)
admin.site.register(CityCompany, ImportExportModelAdmin)
admin.site.register(AllCities, ImportExportModelAdmin)
admin.site.register(OsagoCharacteristics, ImportExportModelAdmin)
admin.site.register(CustomerInfoOsago, ImportExportModelAdmin)
admin.site.register(CustomerInfoZelenaKarta, ImportExportModelAdmin)
admin.site.register(InsuranceDescription, ImportExportModelAdmin)
admin.site.register(Text, ImportExportModelAdmin)
admin.site.register(TurystychnaInsurance, TurystychnaInsuranceAdmin)
admin.site.register(TurystychnaTraveler)
