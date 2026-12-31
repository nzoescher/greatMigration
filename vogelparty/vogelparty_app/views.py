from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import AuthenticationForm
from django.http import JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from vogelparty_app.forms import RegisterForm, GuestForm, UserForm, CommentForm
from vogelparty_app.models import Guest, Article, Comment
from .antwort_fragen_texte import FAQS


def landing_page(request):
    if request.method == 'GET' and request.user.is_authenticated:
        return redirect("main_page")

    if request.method == 'POST':
        aktion = request.POST.get('aktion')

        # Vogelwahl
        if aktion == 'vogel':
            if not request.user.is_authenticated:
                return JsonResponse({'ok': False, 'fehler': {}}, status=403)
            guest, _ = Guest.objects.get_or_create(user=request.user)
            form = GuestForm(request.POST, instance=guest)
            if form.is_valid():
                form.save()
                return JsonResponse({'ok': True, 'name': request.user.username})
            return JsonResponse({'ok': False, 'fehler': form.errors.get_json_data()})

        # Login
        if aktion == 'login':
            form = AuthenticationForm(request, data=request.POST, prefix='login')
            if form.is_valid():
                user = form.get_user()
                login(request, user)
                return JsonResponse({'ok': True, 'name': user.username})
            return JsonResponse({'ok': False, 'fehler': form.errors.get_json_data()})

        # Registrierung
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return JsonResponse({'ok': True, 'name': user.username})
        return JsonResponse({'ok': False, 'fehler': form.errors.get_json_data()})

    return render(request, 'landingPage.html', {
        'form': RegisterForm(),
        'login_form': AuthenticationForm(prefix='login'),
        'guest_form': GuestForm(),
    })

@login_required(login_url='/')
def main_page(request):
    if request.method == 'POST':
        artikel = get_object_or_404(Article, id=request.POST.get('artikel_id'))
        comment_form = CommentForm(request.POST)
        if comment_form.is_valid():
            comment = comment_form.save(commit=False)
            comment.autor = request.user
            comment.artikel = artikel
            comment.save()
            return redirect('main_page')
    else:
        comment_form = CommentForm()

    artikel_liste = Article.objects.prefetch_related('kommentare__autor__guest')

    return render(request, 'mainPage.html', {
        'comment_form': comment_form,
        'artikel_liste': artikel_liste,
    })

@login_required(login_url='/')
def profile(request):
    guest, _ = Guest.objects.get_or_create(user=request.user)

    if request.method == 'POST':
        user_form = UserForm(request.POST, instance=request.user)
        guest_form = GuestForm(request.POST, instance=guest)
        if user_form.is_valid() and guest_form.is_valid():
            user_form.save()
            guest_form.save()
            return redirect('profile')
    else:
        user_form = UserForm(instance=request.user)
        guest_form = GuestForm(instance=guest)

    return render(request, 'profile.html', {'user_form': user_form, 'guest_form': guest_form})


@login_required(login_url="/")
def delete_comment(request, comment_id):
    if request.method == "POST":
        comment = get_object_or_404(Comment, id=comment_id, autor=request.user)
        comment.delete()
    return redirect('main_page')

@login_required(login_url='/')
def edit_comment(request, comment_id):
    if request.method == 'POST':
        comment = get_object_or_404(Comment, id=comment_id, autor=request.user)
        comment_form = CommentForm(request.POST, instance=comment)
        if comment_form.is_valid():
            comment_form.save()
    return redirect('main_page')


@login_required(login_url="/")
def faq(request):
    return render(request, 'faq.html', {'faqs': FAQS})

@login_required(login_url="/")
def lineup(request):
    guests = Guest.objects.filter(status = "ja")
    return render(request, 'lineup.html', {"guests" : guests})

@login_required(login_url="/")
def random_generator(request):
    return render(request, 'random_generator.html')

@login_required(login_url="/")
def info(request):
    return render(request, 'info.html')
