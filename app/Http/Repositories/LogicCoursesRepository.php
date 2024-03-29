<?php

namespace App\Http\Repositories;

use App\Http\Resources\CoursesResource;
use App\Models\Activity;
use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class LogicCoursesRepository
{
    protected $courseRepository;
    protected $activityRepository;
    public function __construct(
        CourseRepository $courseRepository,
        ActivityRepository $activityRepository
    ) {
        $this->courseRepository = $courseRepository;
        $this->activityRepository = $activityRepository;
    }
}
