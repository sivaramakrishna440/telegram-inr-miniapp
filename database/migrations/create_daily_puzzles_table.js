// database/migrations/create_daily_puzzles_table.js
export async function up(knex) {
  await knex.schema.createTable('daily_puzzles', (table) => {
    table.increments('id').primary();
    table.string('type').notNullable();
    table.string('question');
    table.string('answer');
    table.integer('reward').defaultTo(5);
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('daily_puzzles');
}

