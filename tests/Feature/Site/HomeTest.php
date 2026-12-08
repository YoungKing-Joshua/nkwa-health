<?php

namespace Tests\Feature\Site;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HomeTest extends TestCase
{
    use RefreshDatabase;

    public function test_root_redirects_to_dashboard()
    {
        $response = $this->get(route('home'));

        $response->assertRedirect('/dashboard');
    }
}
