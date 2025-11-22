// database/migrations/create_games_table.js
export async function up(knex) {
  await knex.schema.createTable('games', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('description');
    table.integer('reward_per_win').defaultTo(10);
    table.string('image_url');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('games');
}

