from django import forms
from django.contrib.auth.models import User
from django.contrib.auth.forms import UserCreationForm
from vogelparty_app.models import Guest

import hmac
from django.conf import settings


class LoginForm(forms.Form):
    username = forms.CharField(max_length=65)
    password = forms.CharField(max_length=65, widget=forms.PasswordInput)

class RegisterForm(UserCreationForm):
    code = forms.CharField(label="Invitation code")

    class Meta:
        model = User
        fields = ['username', 'email', 'password1', 'password2']

    def clean_code(self):
        code = self.cleaned_data['code'].strip()
        if not hmac.compare_digest(code.lower(), settings.EINLADUNGSCODE.lower()):
            raise forms.ValidationError("Wrong code. Are you a pigeon?")
        return code

class GuestForm(forms.ModelForm):
    class Meta:
        model = Guest
        fields = ['zusage', 'vogel']
