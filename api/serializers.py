from rest_framework import serializers
from .models import *


class OsagoInsuranceSerializer(serializers.ModelSerializer):
    class Meta:
        model = OsagoInsurance
        fields = '__all__'

class ZelenaKartaInsuranceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ZelenaKartaInsurance
        fields = '__all__'

class AllCitiesSerializer(serializers.ModelSerializer):
    class Meta:
        model = AllCities
        fields = '__all__'

class CityCompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = CityCompany
        fields = '__all__'

class OsagoCharacteristicsSerializer(serializers.ModelSerializer):
    class Meta:
        model = OsagoCharacteristics
        fields = '__all__'

class CustomerInfoSerializerOsago(serializers.ModelSerializer):
    class Meta:
        model = CustomerInfoOsago
        fields = '__all__'

class CustomerInfoSerializerZelenaKarta(serializers.ModelSerializer):
    class Meta:
        model = CustomerInfoZelenaKarta
        fields = '__all__'

class InsuranceDescriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = InsuranceDescription
        fields = '__all__'

class TextSerializer(serializers.ModelSerializer):
    class Meta:
        model = Text
        fields = '__all__'


class TurystychnaInsuranceSerializer(serializers.ModelSerializer):
    class Meta:
        model = TurystychnaInsurance
        fields = '__all__'

class TurystychnaTravelerSerializer(serializers.ModelSerializer):
    class Meta:
        model = TurystychnaTraveler
        fields = '__all__'