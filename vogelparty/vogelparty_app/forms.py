from django import forms
from django.contrib.auth.models import User
from django.contrib.auth.forms import UserCreationForm

from vogelparty import settings
from vogelparty_app.models import Guest, Comment

import hmac


class RegisterForm(UserCreationForm):
    code = forms.CharField(label="Invitation code")

    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'username', 'email', 'password1', 'password2']

    def clean_code(self):
        code = self.cleaned_data['code'].strip()
        if not hmac.compare_digest(code.lower(), settings.EINLADUNGSCODE.lower()):
            raise forms.ValidationError("Wrong code. Are you a pigeon?")
        return code

class GuestForm(forms.ModelForm):
    class Meta:
        model = Guest
        fields = ['status', 'bird', 'about_me']
        widgets = {
            'about_me': forms.Textarea(attrs={'rows': 5}),
        }

class UserForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['username', 'first_name', 'last_name', 'email']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'].disabled = True

class CommentForm(forms.ModelForm):
    class Meta:
        model = Comment
        fields = ['text']
