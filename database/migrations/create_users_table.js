// database/migrations/create_users_table.js

export async function up(knex) {
  await knex.schema.createTable('users', (table) => {
    table.string('id').primary();
    table.string('telegram_id').unique();
    table.string('username');
    table.string('nation');
    table.integer('balance').defaultTo(0);
    table.integer('total_pph').defaultTo(0);
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('users');
}

