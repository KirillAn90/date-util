#!/usr/bin/env node

const yargs = require('yargs');
const { hideBin } = require('yargs/helpers');

// Вспомогательная функция для форматирования даты в ISO
const formatISO = (date) => date.toISOString();

// Вспомогательная функция для добавления/вычитания единиц времени
const adjustDate = (date, units) => {
  const result = new Date(date);
  if (units.days) result.setDate(result.getDate() + units.days);
  if (units.months) result.setMonth(result.getMonth() + units.months);
  if (units.years) result.setFullYear(result.getFullYear() + units.years);
  return result;
};

// Парсинг аргументов
const argv = yargs(hideBin(process.argv))
  .command('current', 'Получить текущую дату и время', (yargs) =>
    yargs
      .option('year', {
        alias: 'y',
        describe: 'Текущий год',
        type: 'boolean'
      })
      .option('month', {
        alias: 'm',
        describe: 'Текущий месяц',
        type: 'boolean'
      })
      .option('date', {
        alias: 'd',
        describe: 'Дата в календарном месяце',
        type: 'boolean'
      })
  )
  .command('add', 'Добавить время к текущей дате', (yargs) =>
    yargs
      .option('days', {
        alias: 'd',
        describe: 'Количество дней',
        type: 'number'
      })
      .option('months', {
        alias: 'm',
        describe: 'Количество месяцев',
        type: 'number'
      })
      .option('years', {
        alias: 'y',
        describe: 'Количество лет',
        type: 'number'
      })
  )
  .command('sub', 'Вычесть время из текущей даты', (yargs) =>
    yargs
      .option('days', {
        alias: 'd',
        describe: 'Количество дней',
        type: 'number'
      })
      .option('months', {
        alias: 'm',
        describe: 'Количество месяцев',
        type: 'number'
      })
      .option('years', {
        alias: 'y',
        describe: 'Количество лет',
        type: 'number'
      })
  )
  .help()
  .alias('help', 'h')
  .argv;

// Основная логика
const now = new Date();

if (argv._.includes('current')) {
  if (argv.year || argv.y) {
    console.log(now.getFullYear());
  } else if (argv.month || argv.m) {
    console.log(now.getMonth() + 1); // Месяц от 1 до 12
  } else if (argv.date || argv.d) {
    console.log(now.getDate());
  } else {
    console.log(formatISO(now));
  }
} else if (argv._.includes('add')) {
  const adjusted = adjustDate(now, {
    days: argv.days,
    months: argv.months,
    years: argv.years
  });
  console.log(formatISO(adjusted));
} else if (argv._.includes('sub')) {
  const adjusted = adjustDate(now, {
    days: -argv.days,
    months: -argv.months,
    years: -argv.years
  });
  console.log(formatISO(adjusted));
} else {
  console.log('Неизвестная команда. Используйте --help для справки.');
}
