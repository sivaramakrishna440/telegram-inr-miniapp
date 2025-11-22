// database/migrations/create_social_table.js
export async function up(knex) {
  await knex.schema.createTable('social', (table) => {
    table.increments('id').primary();
    table.string('user_id').notNullable();
    table.integer('friends_count').defaultTo(0);
    table.integer('referrals').defaultTo(0);
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('social');
}

