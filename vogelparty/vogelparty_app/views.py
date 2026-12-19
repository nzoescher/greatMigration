from django.contrib.auth import login
from django.contrib.auth.forms import AuthenticationForm
from django.http import JsonResponse
from django.shortcuts import render
from vogelparty_app.forms import RegisterForm

def landing_page(request):
    if request.method == 'POST':
        if request.POST.get('aktion') == 'login':
            form = AuthenticationForm(request, data=request.POST, prefix='login')
        else:
            form = RegisterForm(request.POST)

        if not form.is_valid():
            return JsonResponse({'ok': False, 'fehler': form.errors.get_json_data()})

        user = form.get_user() if request.POST.get('aktion') == 'login' else form.save()
        login(request, user)
        return JsonResponse({'ok': True, 'name': user.username})

    return render(request, 'landingPage.html', {
        'form': RegisterForm(),
        'login_form': AuthenticationForm(prefix='login'),
    })

def main_page(request):
    return render(request, "mainPage.html")