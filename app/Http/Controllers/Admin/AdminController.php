<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\OrderHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function index(Request $request){
      
        $transactions = OrderHistory::select(
            DB::raw('sum(price) as alltime'),
            DB::raw('sum(case when MONTH(created_at) = MONTH(CURRENT_DATE()) then price else 0 end) as thismonth'),
            DB::raw('count(*) as total_order'),
            DB::raw('count(case when status = "success" then 1 else null end) as success'),
            DB::raw('sum(tax) as income_alltime'),
            DB::raw('sum(case when MONTH(created_at) = MONTH(CURRENT_DATE()) then tax else 0 end) as income_thismonth'),
        )->get();

        $users = DB::table('users')->select(
            DB::raw('count(*) as alltime'),
            DB::raw('count(case when MONTH(created_at) = MONTH(CURRENT_DATE()) then 1 else null end) as thismonth'),
        )->get();

        $courses = DB::table('courses')->select(
            DB::raw('count(*) as alltime'),
            DB::raw('count(case when MONTH(created_at) = MONTH(CURRENT_DATE()) then 1 else null end) as thismonth'),
            DB::raw('count(case when status = "draft" then 1 else null end) as draft'),
            DB::raw('count(case when status = "published" then 1 else null end) as published'),
            DB::raw('count(case when status = "unpublished" then 1 else null end) as unpublished'),
            DB::raw('count(case when status = "pending" then 1 else null end) as pending'),
        )->get();
        //count kursus group by status ,, draft,published and unpublished,, but keep 0 if not exist
     
      
      

        $summary = [
            'transactions' => [
                'alltime' => convertNumberToHuman($transactions[0]->alltime),
                'thismonth' => convertNumberToHuman($transactions[0]->thismonth),
            ],
            'users' => ['alltime' => $users[0]->alltime, 'thismonth' => $users[0]->thismonth],
            'courses' => ['alltime' => $courses[0]->alltime, 'thismonth' => $courses[0]->thismonth ],
            'incomes' => [
                'alltime' => convertNumberToHuman($transactions[0]->income_alltime),
                'thismonth' => convertNumberToHuman($transactions[0]->income_thismonth),
            ],
        ];
        // for grafik status course
        $courses_count = [
            'draft' => $courses[0]->draft,
            'published' => $courses[0]->published,
            'unpublished' => $courses[0]->unpublished,
            'pending' => $courses[0]->pending,
        ];

        // for grafik transaksi and income

        $trxeachmonth = OrderHistory::selectRaw('MONTH(created_at) as month, sum(price) as total,count(*) as total_trx')
            ->whereYear('created_at', date('Y'))->where('status','success')
            ->groupBy('month')
            ->get();

            $incomeeachmonth = OrderHistory::selectRaw('MONTH(created_at) as month, sum(tax) as total')
                ->whereYear('created_at', date('Y'))->where('status','success')
                ->groupBy('month')
                ->get();
        $grafiktransactions = [];
        for($month=1;$month<=12;$month++){
            $grafiktransactions['trx_count'][$month] = 0;
            $grafiktransactions['trx_total'][$month] = 0;
            $grafiktransactions['income'][$month] = 0;
            $grafiktransactions['total_trx'] = 0;
            $grafiktransactions['total_count'] = 0;
            $grafiktransactions['total_income'] = 0;
        }

        foreach($trxeachmonth as $trx){
            $grafiktransactions['total_trx'] =  $grafiktransactions['total_trx'] + $trx->total;
            $grafiktransactions['total_count'] = $grafiktransactions['total_count'] + $trx->total_trx;
            $grafiktransactions['trx_count'][$trx->month] = $trx->total_trx;
            $grafiktransactions['trx_total'][$trx->month] = $trx->total;
        }

        foreach($incomeeachmonth as $income){
            $grafiktransactions['total_income'] = $grafiktransactions['total_income'] + $income->total;
            $grafiktransactions['income'][$income->month] = $income->total;
        }

    


         
         
        return inertia('Admin/Index',compact('summary','courses_count','grafiktransactions'));
    }
}
