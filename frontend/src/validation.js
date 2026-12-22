const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function validateLogin(username, password) {
  const errors = {}
  if (!username.trim()) {
    errors.username = 'Введите логин'
  }
  if (!password) {
    errors.password = 'Введите пароль'
  }
  return errors
}

export function validateRegister(username, password) {
  const errors = {}
  const name = username.trim()
  if (!name) {
    errors.username = 'Введите логин'
  } else if (name.length < 3) {
    errors.username = 'Логин должен быть не короче 3 символов'
  }
  if (!password) {
    errors.password = 'Введите пароль'
  } else if (password.length < 6) {
    errors.password = 'Пароль должен быть не короче 6 символов'
  }
  return errors
}

export function validateGradeForm(form) {
  const errors = {}
  if (!form.studentId) {
    errors.studentId = 'Выберите ученика'
  }
  if (!form.subjectId) {
    errors.subjectId = 'Выберите предмет'
  }
  const value = Number(form.value)
  if (!form.value) {
    errors.value = 'Выберите оценку'
  } else if (!Number.isInteger(value) || value < 1 || value > 5) {
    errors.value = 'Оценка должна быть от 1 до 5'
  }
  if (!form.gradeDate) {
    errors.gradeDate = 'Укажите дату'
  } else if (!DATE_PATTERN.test(form.gradeDate)) {
    errors.gradeDate = 'Дата должна быть в формате ГГГГ-ММ-ДД'
  }
  if (form.comment.trim().length > 200) {
    errors.comment = 'Комментарий не длиннее 200 символов'
  }
  return errors
}

export function validateStudentFilters(query) {
  if (query.trim().length > 40) {
    return 'Поиск не длиннее 40 символов'
  }
  return ''
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
