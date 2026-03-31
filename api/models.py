from django.db import models
from phonenumber_field.modelfields import PhoneNumberField


class OsagoInsurance(models.Model):
    class Meta:
        verbose_name = "Прайс"
        verbose_name_plural = "Прайси автоцивілка"

    cyrillic_car_type = models.CharField(max_length=50)
    latin_car_type = models.CharField(max_length=50)
    cyrillic_characteristics = models.CharField(max_length=100)
    latin_characteristics = models.CharField(max_length=100)
    zone = models.IntegerField()
    company = models.CharField(max_length=20)
    photo = models.ImageField(upload_to='images/')
    price = models.FloatField(null=True, blank=True)
    first_age = models.FloatField(null=True, blank=True)
    second_age = models.FloatField(null=True, blank=True)
    third_age = models.FloatField(null=True, blank=True)

class ZelenaKartaInsurance(models.Model):
    class Meta:
        verbose_name = "Прайс"
        verbose_name_plural = "Прайси зелена карта"

    cyrillic_car_type = models.CharField(max_length=50)
    latin_car_type = models.CharField(max_length=50)
    cyrillic_duration = models.CharField(max_length=20)
    latin_duration = models.CharField(max_length=20)
    latin_travel_place = models.CharField(max_length=20)
    company = models.CharField(max_length=20)
    photo = models.ImageField(upload_to='images/')
    price = models.FloatField()

class InsuranceDescription(models.Model):
    class Meta:
        verbose_name = "Опис"
        verbose_name_plural = "Опис компаній"

    company = models.CharField(max_length=20)
    description = models.CharField(max_length=200)

class OsagoCharacteristics(models.Model):
    class Meta:
        verbose_name = "Характеристика"
        verbose_name_plural = "Характеристики автоцивілки"

    latin_car_type = models.CharField(max_length=50)
    cyrrilic_characteristics = models.CharField(max_length=50)
    latin_characteristics = models.CharField(max_length=50)

class CityCompany(models.Model):
    class Meta:
        verbose_name = "Зона за містом"
        verbose_name_plural = "Зони за містами"

    cyrrilic_city = models.CharField(max_length=50)
    latin_city = models.CharField(max_length=50)
    oranta = models.IntegerField()
    persha = models.IntegerField()
    interpolis = models.IntegerField()
    euroins = models.IntegerField()
    kniazha = models.IntegerField()
    uniqa = models.IntegerField()
    pzu = models.IntegerField()

class AllCities(models.Model):
    class Meta:
        verbose_name = "Місто"
        verbose_name_plural = "Всі міста"

    cyrrilic_city = models.CharField(max_length=50)
    latin_city = models.CharField(max_length=50)

class CustomerInfoOsago(models.Model):
    class Meta:
        verbose_name = "Покупець"
        verbose_name_plural = "Інформація покупця автоцивілка"

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    telephone_number = PhoneNumberField()
    email = models.EmailField()
    surname = models.CharField(max_length=30)
    name = models.CharField(max_length=20)
    fathername = models.CharField(max_length=20)
    birthdate = models.DateField()

    ipn = models.IntegerField()
    document_type = models.CharField(max_length=20)
    document_number = models.CharField(max_length=20)
    document_unsr_or_series = models.CharField(max_length=20)
    document_creation_date = models.DateField()
    document_recieving_place = models.CharField(max_length=50)

    region = models.CharField(max_length=30)
    city = models.CharField(max_length=30)
    street = models.CharField(max_length=30)
    flat_number = models.IntegerField()

    car_brand = models.CharField(max_length=20)
    car_model = models.CharField(max_length=20)
    car_creation_year = models.IntegerField()
    car_vin = models.CharField(max_length=17)
    car_plate = models.CharField(max_length=15)

    company = models.CharField(max_length=20)
    insurance_car_type = models.CharField(max_length=50)
    insurance_characteristics = models.CharField(max_length=50)
    insurance_privilege = models.CharField(max_length=15)
    insurance_zone = models.IntegerField()
    insurance_age = models.CharField(max_length=20, null=True, blank=True)
 
class CustomerInfoZelenaKarta(models.Model):
    class Meta:
        verbose_name = "Покупець"
        verbose_name_plural = "Інформація покупця зелена карта"

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    telephone_number = PhoneNumberField()
    email = models.EmailField()
    surname = models.CharField(max_length=30)
    name = models.CharField(max_length=20)
    fathername = models.CharField(max_length=20)
    birthdate = models.DateField()

    region = models.CharField(max_length=30)
    city = models.CharField(max_length=30)
    street = models.CharField(max_length=30)
    flat_number = models.IntegerField()

    car_brand = models.CharField(max_length=20)
    car_model = models.CharField(max_length=20)
    car_plate = models.CharField(max_length=15)

    company = models.CharField(max_length=20)
    insurance_car_type = models.CharField(max_length=30)
    insurance_duration = models.CharField(max_length=10)
    insurance_region = models.CharField(max_length=20)

class Text(models.Model):
    class Meta:
        verbose_name = "Текст"
        verbose_name_plural = "Тексти"

    insurance_type = models.CharField(max_length=20)
    # photo_path = models.ImageField(upload_to='images/')
    date = models.DateField()
    title = models.CharField(max_length=50)
    main_text = models.TextField()




# Turystychna 
class TurystychnaInsurance(models.Model):
    class Meta:
        verbose_name = "Страхування"
        verbose_name_plural = "Інформація покупців туристична"

    countries = models.CharField(max_length=100)
    duration = models.IntegerField()
    onetime = models.BooleanField(default=False)
    sport = models.BooleanField(default=False)
    activeHoliday = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

class TurystychnaTraveler(models.Model):
    class Meta:
        verbose_name = "Подорожуючий"
        verbose_name_plural = "Подорожуючі"

    insurance = models.ForeignKey(TurystychnaInsurance, on_delete=models.CASCADE, related_name="insured_persons")
    cyrrilic_surname = models.CharField(max_length=100)
    cyrrilic_name = models.CharField(max_length=100)
    latin_surname = models.CharField(max_length=100)
    latin_name = models.CharField(max_length=100)
    birthdate = models.DateField()
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    series = models.CharField(max_length=20)
    number = models.CharField(max_length=20)
    document_creation_date = models.DateField()


    