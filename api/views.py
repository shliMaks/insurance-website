from django.db.models import Q
from .models import *
from .serializers import *
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.views.decorators.csrf import ensure_csrf_cookie
from django.http import JsonResponse
from django.core.mail import send_mail
from django.shortcuts import render


def custom_404(request, exception):
    return render(request, '404.html', status=404)


# Osago
class OsagoInsuranceView(generics.ListAPIView):
    queryset = OsagoInsurance.objects.all()
    serializer_class = OsagoInsuranceSerializer
class GetOsagoInsurance(APIView):
    serializer_class = OsagoInsuranceSerializer

    def get(self, request, format=None):
        car_type = request.GET.get('car')
        characteristics = request.GET.get('characteristics')
        zone = request.GET.get('zone')
        company = request.GET.get('company')

        query = Q()
        if car_type:
            query &= Q(latin_car_type=car_type)
        if characteristics:
            query &= Q(latin_characteristics=characteristics)
        if zone:
            query &= Q(zone=zone)
        if company:
            query &= Q(company=company)

        if query:
            insurances = OsagoInsurance.objects.filter(query)
            if insurances.exists():
                data = OsagoInsuranceSerializer(insurances, many=True).data
                return Response(data, status=status.HTTP_200_OK)
            return Response([], status=status.HTTP_200_OK)
        return Response({'Bad Request': 'No parameters provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)
class GetOsagoInsuranceData(APIView):
    serializer_class = OsagoInsuranceSerializer

    def get(self, request, format=None):
        insurance_id = request.GET.get('id')
        if insurance_id != None:
            insurance = OsagoInsurance.objects.filter(id=insurance_id)
            if len(insurance) > 0:
                data = OsagoInsuranceSerializer(insurance[0]).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Insurance Not Found': 'No insurances match the given parameters.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No parameters provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)
class OsagoCharacteristicsView(generics.ListAPIView):
    queryset = OsagoCharacteristics.objects.all()
    serializer_class = OsagoCharacteristicsSerializer
class GetOsagoCharacteristics(APIView):
    serializer_class = OsagoCharacteristicsSerializer
    
    def get(self, request, format=None):
        car = request.GET.get('car')
        if car != None:
            characteristics = OsagoCharacteristics.objects.filter(latin_car_type=car)
            if len(characteristics) > 0:
                data = OsagoCharacteristicsSerializer(characteristics, many=True).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Zone Not Found': 'No zone match the given city.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No city provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)
class CustomerInfoOsagoView(generics.ListAPIView):
    queryset = CustomerInfoOsago.objects.all()
    serializer_class = CustomerInfoSerializerOsago
class CreateCustomerInfoOsago(generics.CreateAPIView):
    serializer_class = CustomerInfoSerializerOsago

    def post(self, request, format=None):
        telephone_number = request.data.get('phone')
        email = request.data.get('email')
        ipn = request.data.get('ipn')
        surname = request.data.get('surname')
        name = request.data.get('name')
        fathername = request.data.get('fathername')
        birthdate = request.data.get('birthdate')

        document_type = request.data.get('document')
        document_number = request.data.get('number')
        document_unsr_or_series = request.data.get('seriesOrUnsr')
        document_creation_date = request.data.get('creationDate')
        document_recieving_place = request.data.get('recievingPlace')

        region = request.data.get('region')
        city = request.data.get('city')
        street = request.data.get('street')
        flat_number = request.data.get('apartment')
        car_brand = request.data.get('brand')
        car_model = request.data.get('model')
        car_creation_year = request.data.get('year')
        car_vin = request.data.get('vin')
        car_plate = request.data.get('plate')

        company = request.data.get('company')
        insurance_car_type = request.data.get('cyrillic_car_type')
        insurance_characteristics = request.data.get('cyrillic_characteristics')
        insurance_zone = request.data.get('zone')
        insurance_privilege = request.data.get('privilege')
        insurance_age = request.data.get('age')
        
        all_params = [company, telephone_number, email, ipn, surname, name, fathername, birthdate,
                    document_type, document_number, document_unsr_or_series,
                    document_creation_date, document_recieving_place,
                    region, city, street, flat_number, car_brand,
                    car_model, car_creation_year, car_vin, car_plate, insurance_car_type,
                    insurance_characteristics, insurance_zone, insurance_privilege,
                    insurance_age]

        # for i in all_params:
        #     if not i:
        #         print(i, all_params.index(i))

        # if not all(all_params):
        #     return Response(
        #         {'error': f'Not all parameters are provided. {all_params} '},
        #         status=status.HTTP_400_BAD_REQUEST)
 
        customer = CustomerInfoOsago.objects.create(
            telephone_number=telephone_number,
            email=email,
            surname=surname,
            name=name,
            fathername=fathername,
            birthdate=birthdate,
            ipn=ipn,
            document_type=document_type,
            document_number=document_number,
            document_unsr_or_series=document_unsr_or_series,
            document_creation_date=document_creation_date,
            document_recieving_place=document_recieving_place,
            region=region,
            city=city,
            street=street,
            flat_number=flat_number,
            car_brand=car_brand,
            car_model=car_model,
            car_creation_year=car_creation_year,
            car_vin=car_vin,
            car_plate=car_plate,
            company=company,
            insurance_car_type=insurance_car_type,
            insurance_characteristics=insurance_characteristics,
            insurance_zone=insurance_zone,
            insurance_privilege=insurance_privilege,
            insurance_age=insurance_age,
        ) 
        
        message = f"""
        Компанія: {customer.company}
        Телефон: {customer.telephone_number}
        Email: {customer.email}
        ІПН: {customer.ipn}
        Прізвище: {customer.surname}
        Ім'я: {customer.name}
        По батькові: {customer.fathername}
        Дата народження: {customer.birthdate}
        Тип документу: {customer.document_type}
        Номер документу: {customer.document_number}
        Серія або UNSR: {customer.document_unsr_or_series}
        Дата видачі документу: {customer.document_creation_date}
        Місце видачі документу: {customer.document_recieving_place}
        Регіон: {customer.region}
        Місто: {customer.city}
        Вулиця: {customer.street}
        Квартира: {customer.flat_number}
        Марка авто: {customer.car_brand}
        Модель авто: {customer.car_model}
        Рік випуску авто: {customer.car_creation_year}
        VIN-код авто: {customer.car_vin}
        Номерний знак авто: {customer.car_plate}
        Тип авто: {customer.insurance_car_type}
        Характеристики авто: {customer.insurance_characteristics}
        Зона страхування: {customer.insurance_zone}
        Пільга: {customer.insurance_privilege}
        {f"Вік: {customer.insurance_age}" if customer.insurance_age else ""}
        """
        
        polis_message = message + f"\nhttps://polis24.in.ua/admin/api/customerinfozelenakarta/{customer.id}/change/"

        subject_to_polis = "Юхууу, купили ще одну автоцивілку"
        subject_to_client = "Інформація, яку ви вказали, при оформленні автоцивілки"
        polis_email = ['polis24.in.ua@gmail.com']
        clients_email = [email]
        send_mail(subject_to_client, message, 'settings.EMAIL_HOST_USER', clients_email, fail_silently=False)
        send_mail(subject_to_polis, polis_message, 'settings.EMAIL_HOST_USER', polis_email, fail_silently=False)

        return Response({"message": "Дані збережено, очікуйте на дзвінок від нашого менеджера."}, status=status.HTTP_201_CREATED)


# Descriptions
class InsuranceDescriptionView(generics.ListAPIView):
    queryset = InsuranceDescription.objects.all()
    serializer_class = InsuranceDescriptionSerializer
class GetInsuranceDescription(APIView):
    serializer_class = InsuranceDescriptionSerializer

    def get(self, request, format=None):
        company = request.GET.get('company')
        if company != None:
            description = InsuranceDescription.objects.filter(company=company)
            if len(description) > 0:
                data = InsuranceDescriptionSerializer(description[0]).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Zone Not Found': 'No zone match the given city.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No city provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)


# Cities
class AllCitiesView(generics.ListAPIView):
    queryset = AllCities.objects.all()
    serializer_class = AllCitiesSerializer
class GetCityCompany(APIView):
    serializer_class = CityCompanySerializer

    def get(self, request, format=None):
        city = request.GET.get('city')
        if city != None:
            zone = CityCompany.objects.filter(latin_city=city)
            if len(zone) > 0:
                data = CityCompanySerializer(zone[0]).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Zone Not Found': 'No zone match the given city.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No city provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)


# Zelena-karta
class ZelenaKartaInsuranceView(generics.ListAPIView):
    queryset = ZelenaKartaInsurance.objects.all()
    serializer_class = ZelenaKartaInsuranceSerializer
class GetZelenaKartaInsurance(APIView):
    serializer_class = ZelenaKartaInsuranceSerializer

    def get(self, request, format=None):
        car_type = request.GET.get('car')
        duration = request.GET.get('duration')
        country = request.GET.get('country')

        query = Q()
        if car_type:
            query &= Q(latin_car_type=car_type)
        if duration:
            query &= Q(latin_duration=duration)
        if country:
            query &= Q(latin_travel_place=country)

        if query:
            insurances = ZelenaKartaInsurance.objects.filter(query)
            if insurances.exists():
                data = ZelenaKartaInsuranceSerializer(insurances, many=True).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Insurance Not Found': 'No insurances match the given parameters.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No parameters provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)
class GetZelenaKartaInsuranceData(APIView):
    serializer_class = ZelenaKartaInsuranceSerializer

    def get(self, request, format=None):
        insurance_id = request.GET.get('id')
        if insurance_id != None:
            insurance = ZelenaKartaInsurance.objects.filter(id=insurance_id)
            if len(insurance) > 0:
                data = ZelenaKartaInsuranceSerializer(insurance[0]).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Insurance Not Found': 'No insurances match the given parameters.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No parameters provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)
class CustomerInfoZelenaKartaView(generics.ListAPIView):
    queryset = CustomerInfoZelenaKarta.objects.all()
    serializer_class = CustomerInfoSerializerZelenaKarta
class CreateCustomerInfoZelenaKarta(generics.CreateAPIView):
    serializer_class = CustomerInfoSerializerZelenaKarta

    def post(self, request, format=None):
        telephone_number = request.data.get('phone')
        email = request.data.get('email')
        surname = request.data.get('surname')
        name = request.data.get('name')
        fathername = request.data.get('fathername')
        birthdate = request.data.get('birthdate')

        region = request.data.get('region')
        city = request.data.get('city')
        street = request.data.get('street')
        flat_number = request.data.get('apartment')

        car_brand = request.data.get('brand')
        car_model = request.data.get('model')
        car_plate = request.data.get('plate')

        company = request.data.get('company')
        insurance_car_type = request.data.get('cyrillic_car_type')
        insurance_duration = request.data.get('cyrillic_duration')
        insurance_region = request.data.get('latin_travel_place')

        
        all_params = [company, telephone_number, email, surname, name, fathername, birthdate,
                    region, city, street, flat_number, car_brand, car_model, car_plate,
                    insurance_car_type, insurance_duration, insurance_region]

        if not all(all_params):
            return Response(
                {'error': f'Not all parameters are provided. {all_params} '},
                status=status.HTTP_400_BAD_REQUEST)
 
        customer = CustomerInfoZelenaKarta.objects.create(
            telephone_number=telephone_number,
            email=email,
            surname=surname,
            name=name,
            fathername=fathername,
            birthdate=birthdate,

            region=region,
            city=city,
            street=street,
            flat_number=flat_number,

            car_brand=car_brand,
            car_model=car_model,
            car_plate=car_plate,

            company=company,
            insurance_car_type=insurance_car_type,
            insurance_duration=insurance_duration,
            insurance_region=insurance_region,
        ) 
        
        message = f"""
        Телефон: {customer.telephone_number}
        Email: {customer.email}
        Прізвище: {customer.surname}
        Ім'я: {customer.name}
        По батькові: {customer.fathername}
        Дата народження: {customer.birthdate}

        Регіон: {customer.region}
        Місто: {customer.city}
        Вулиця: {customer.street}
        Квартира: {customer.flat_number}

        Марка авто: {customer.car_brand}
        Модель авто: {customer.car_model}
        Номерний знак авто: {customer.car_plate}

        Компанія: {customer.company}
        Тип авто: {customer.insurance_car_type}
        Тривалість: {customer.insurance_duration}
        Зона дій: {customer.insurance_region}
        """

        polis_message = message + f"\nhttps://polis24.in.ua/admin/api/customerinfoosago/{customer.id}/change/"


        subject_to_polis = "Юхууу, купили ще одну зелену карту"
        subject_to_client = "Інформація, яку ви вказали, при оформленні зеленої карти"
        polis_email = ['polis24.in.ua@gmail.com']
        clients_email = [email]
        send_mail(subject_to_client, message, 'settings.EMAIL_HOST_USER', clients_email, fail_silently=False)
        send_mail(subject_to_polis, polis_message, 'settings.EMAIL_HOST_USER', polis_email, fail_silently=False)

        return Response({"message": "Дані збережено, очікуйте на дзвінок від нашого менеджера."}, status=status.HTTP_201_CREATED)


# Texts
class AllTextsView(generics.ListAPIView):
    queryset = Text.objects.all()
    serializer_class = TextSerializer
class GetText(APIView):
    serializer_class = TextSerializer

    def get(self, request, format=None):
        insurance_type = request.GET.get('insurance_type')
        if insurance_type != None:
            text = Text.objects.filter(insurance_type=insurance_type)
            if len(text) > 0:
                data = TextSerializer(text, many=True).data
                return Response(data, status=status.HTTP_200_OK)
            return Response({'Zone Not Found': 'No text match the given insurance_type.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'Bad Request': 'No insurance_type provided in the request.'}, status=status.HTTP_400_BAD_REQUEST)


# Turystychna
class CreateCustomerInfoTurystychna(generics.CreateAPIView):
    serializer_class = TurystychnaInsuranceSerializer

    def post(self, request, format=None):
        countries = request.data.get('countries')
        duration = request.data.get('duration')
        onetime = request.data.get('onetime', False)
        sport = request.data.get('sport', False)
        active_holiday = request.data.get('activeHoliday', False)

        # Перевіряємо, чи всі параметри заповнені
        if not all([countries, duration]):
            return Response(
                {'error': 'Не всі параметри заповнені'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Створюємо запис страхування
        insurance = TurystychnaInsurance.objects.create(
            countries=countries,
            duration=duration,
            onetime=onetime,
            sport=sport,
            activeHoliday=active_holiday,
        )

        return Response(
            {"message": "Страхування створено", "insurance_id": insurance.id},
            status=status.HTTP_201_CREATED
        )

class AddTravelersToTurystychnaInsurance(generics.CreateAPIView):
    serializer_class = TurystychnaTravelerSerializer

    def post(self, request, format=None):
        insurance_id = request.data.get('insurance_id')
        travelers_data = request.data.get('travelersData', [])

        if not insurance_id or not travelers_data:
            return Response(
                {'error': 'insurance_id and travelersData are required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            insurance = TurystychnaInsurance.objects.get(id=insurance_id)
        except TurystychnaInsurance.DoesNotExist:
            return Response({'error': 'Insurance not found'}, status=status.HTTP_404_NOT_FOUND)

        travelers = []
        for traveler in travelers_data:
            travelers.append(TurystychnaTraveler(
                insurance=insurance,
                cyrrilic_surname=traveler.get('cyrrilicSurname'),
                cyrrilic_name=traveler.get('cyrrilicName'),
                latin_surname=traveler.get('latinSurname'),
                latin_name=traveler.get('latinName'),
                birthdate=traveler.get('birthdate'),
                phone=traveler.get('phone'),
                email=traveler.get('email'),
                series=traveler.get('series'),
                number=traveler.get('number'),
                document_creation_date=traveler.get('documentCreationDate'),
            ))

        TurystychnaTraveler.objects.bulk_create(travelers)

        message = f"""
        Створюється туристичне страхування
        https://polis24.in.ua/admin/api/turystychnainsurance/{insurance_id}/change/
        """

        subject_to_polis = "Юхууу, купили ще одне туристичне страхування"
        polis_email = ['polis24.in.ua@gmail.com']
        send_mail(subject_to_polis, message, 'settings.EMAIL_HOST_USER', polis_email, fail_silently=False)

        return Response(
            {"message": "Дані збережено, очікуйте на дзвінок від нашого менеджера."},
            status=status.HTTP_201_CREATED
        )


@ensure_csrf_cookie
def set_csrf_cookie(request):
    return JsonResponse({'message': 'CSRF cookie set'})