import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import { MainService } from '../../main.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { differenceInCalendarDays } from 'date-fns';

@Component({
  selector: 'app-customer-statement',
  templateUrl: './customer-statement.component.html',
  styleUrls: ['./customer-statement.component.css']
})
export class CustomerStatementComponent implements OnInit {
  date: Date[] | null = null;
  from_date = '';
  to_date = '';
  todayDate = new Date();
  customersData: any[] = [];
  selectedCustomer: any;
  statement: any[] = [];
  total_bill_amount = 0;
  total_collected_amount = 0;
  total_balance = 0;
  open_balance = 0;
  dateFormat = 'dd-MM-yyyy';
  disabledDate = (current: Date): boolean =>
    differenceInCalendarDays(current, new Date()) > 0;

  constructor(
    private mainService: MainService,
    private message: NzMessageService
  ) { }

  ngOnInit(): void {
    const endDate = new Date();
    const dateRange = [moment(endDate).subtract(3, 'months').toDate(), endDate];
    this.date = dateRange;
    this.onChange(dateRange);
    this.getCustomerStatement();
  }

  onChange(result: Date[]) {
    if (result && result.length > 0) {
      this.from_date = moment(result[0]).format('DD-MM-YYYY');
      this.to_date = moment(result[1]).format('DD-MM-YYYY');
    } else {
      this.from_date = '';
      this.to_date = ''
      this.date = null;
    }
    this.statement = [];
  }

  onCustomerSelect(event: any) {
    this.statement = [];
  }

  getCustomers() {
    const requestBody = {};
    this.mainService.spinning.emit(true);
    this.mainService.getCustomers(requestBody).subscribe(
      (data: any) => {
        const customers = data.data;
        this.mainService.spinning.emit(false);
        this.customersData = customers;
      },
      err => {
        console.log('get customers err ', err);
        this.mainService.spinning.emit(false);
        this.customersData = [];
      }
    );
  }

  getStatement() {
    this.statement = [];
    this.getCustomerStatement();
  }

  getCustomerStatement() {
    let requestBody: any = {};
    if (this.from_date !== '') {
      requestBody['from_date'] = this.from_date
    }
    if (this.to_date !== '') {
      requestBody['to_date'] = this.to_date
    }
    this.mainService.spinning.emit(true);
    this.mainService.getCustomerStatement(requestBody).subscribe(
      (data: any) => {
        this.mainService.spinning.emit(false);
        if (data && data.data && data.data.length > 0) {
          this.statement = data.data;
        } else {
          this.statement = [];
        }
      },
      err => {
        console.log('get customers err ', err);
        this.message.create('error', err.error.message);
        this.mainService.spinning.emit(false);
      }
    );
  }

}
